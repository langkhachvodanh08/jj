import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  FastForward,
  MessageSquare,
  Pause,
  RotateCcw,
  Shield,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ActiveSession,
  ChoiceOption,
  DecisionRecord,
  DialogueNode,
  SafetyLevel,
  Scenario,
} from '../types/scenario';
import {
  buildDecisionRecord,
  computeLiveSafetyPercent,
  formatPlayerText,
  getNodeById,
  resolveEndingNode,
  shuffleChoices,
} from '../utils/engine';
import { getNudgeSequence, NUDGE_TIMING_MS } from '../utils/nudge';
import { DEFAULT_THEME, SCENARIO_THEME } from '../utils/cardTheme';

interface ChatSimulationViewProps {
  scenario: Scenario;
  playerName: string;
  initialSession: ActiveSession;
  onSessionChange: (session: ActiveSession) => void;
  onComplete: (history: DecisionRecord[], endingNode: DialogueNode) => void;
  onRestart: () => void;
  onExit: () => void;
}

interface RenderedBubble {
  id: string;
  sender: 'contact' | 'user' | 'system' | 'feedback' | 'nudge' | 'pause-tip';
  text: string;
  timeLabel: string;
  safetyLevel?: SafetyLevel;
  feedbackLabel?: string;
  nudgeLevel?: 1 | 2;
}

function getFeedbackMeta(level: SafetyLevel) {
  if (level === 'safe') {
    return {
      badgeText: 'AN TOÀN',
      calloutLabel: 'An toàn',
      isSafe: true,
      badgeClass: 'border-safe/50 bg-white text-safe',
      calloutClass: 'border-safe/30 bg-safe-soft/75 text-ink',
      labelClass: 'text-safe',
      iconClass: 'text-safe',
    };
  }
  if (level === 'caution') {
    return {
      badgeText: 'CHƯA AN TOÀN',
      calloutLabel: 'Chưa an toàn',
      isSafe: false,
      badgeClass: 'border-caution/50 bg-white text-caution',
      calloutClass: 'border-caution/30 bg-caution-soft/75 text-ink',
      labelClass: 'text-caution',
      iconClass: 'text-caution',
    };
  }
  return {
    badgeText: 'NGUY HIỂM',
    calloutLabel: 'Nguy hiểm',
    isSafe: false,
    badgeClass: 'border-risky/50 bg-white text-risky',
    calloutClass: 'border-risky/30 bg-risky-soft/75 text-ink',
    labelClass: 'text-risky',
    iconClass: 'text-risky',
  };
}

export function ChatSimulationView({
  scenario,
  playerName,
  initialSession,
  onSessionChange,
  onComplete,
  onRestart,
  onExit,
}: ChatSimulationViewProps) {
  const theme = SCENARIO_THEME[scenario.id] ?? DEFAULT_THEME;
  const personalize = (text: string) =>
    formatPlayerText(text, playerName, scenario.defaultPlayerName);
  const personalizedRole = personalize(scenario.userRole);
  const [currentNodeId, setCurrentNodeId] = useState(initialSession.currentNodeId);
  const [history, setHistory] = useState<DecisionRecord[]>(initialSession.history);
  const [fastMode, setFastMode] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const basePastBubbles = useMemo<RenderedBubble[]>(() => {
    const bubbles: RenderedBubble[] = [];
    for (const record of initialSession.history) {
      const node = getNodeById(scenario, record.nodeId);
      if (node) {
        for (const m of node.messages) {
          bubbles.push({
            id: m.id,
            sender: m.sender,
            text: personalize(m.text),
            timeLabel: m.timeLabel,
          });
        }
        const choice = node.choices?.find((c) => c.id === record.choiceId);
        const meta = getFeedbackMeta(record.safetyLevel);
        bubbles.push({
          id: `user-${record.nodeId}-${record.choiceId}`,
          sender: 'user',
          text: record.choiceText,
          timeLabel: choice?.timeLabel ?? '',
          safetyLevel: record.safetyLevel,
        });
        bubbles.push({
          id: `feedback-${record.nodeId}-${record.choiceId}`,
          sender: 'feedback',
          text: record.feedbackExplanation,
          timeLabel: '',
          safetyLevel: record.safetyLevel,
          feedbackLabel: meta.calloutLabel,
        });
      }
    }
    return bubbles;
  }, [initialSession.history, scenario]);

  const [bubbles, setBubbles] = useState<RenderedBubble[]>(basePastBubbles);
  const [typingVisible, setTypingVisible] = useState(false);
  const [choicesReady, setChoicesReady] = useState(false);
  const [endingReady, setEndingReady] = useState(false);

  const currentNode = getNodeById(scenario, currentNodeId);
  const displayedChoices = useMemo(() => {
    if (!currentNode?.choices) return [];
    return shuffleChoices(currentNode.choices);
  }, [currentNode?.id]);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const nudgeTimersRef = useRef<number[]>([]);
  const nudgedNodesRef = useRef<Set<string>>(new Set());

  const clearScheduledTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const clearNudgeTimers = () => {
    for (const id of nudgeTimersRef.current) {
      window.clearTimeout(id);
    }
    nudgeTimersRef.current = [];
  };

  useEffect(() => {
    if (!currentNode) return;
    clearScheduledTimers();
    clearNudgeTimers();
    setChoicesReady(false);
    setEndingReady(false);

    const pendingMessages = currentNode.messages.filter(
      (msg) => !bubbles.some((b) => b.id === msg.id)
    );

    if (fastMode || pendingMessages.length === 0) {
      setTypingVisible(false);
      if (pendingMessages.length > 0) {
        setBubbles((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const toAdd = pendingMessages
            .filter((m) => !existingIds.has(m.id))
            .map((m) => ({
              id: m.id,
              sender: m.sender,
              text: personalize(m.text),
              timeLabel: m.timeLabel,
            }));
          return [...prev, ...toAdd];
        });
      }
      if (currentNode.ending) {
        setEndingReady(true);
      } else {
        setChoicesReady(true);
      }
      setIsLocked(false);
      return;
    }

    let elapsed = history.length > 0 ? 550 : 0;
    pendingMessages.forEach((msg, index) => {
      const wait = msg.delayMs ?? 650;
      const showTypingTimer = window.setTimeout(() => {
        if (msg.sender === 'contact') setTypingVisible(true);
      }, elapsed);
      timersRef.current.push(showTypingTimer);

      elapsed += Math.min(wait, 900);
      const deliverTimer = window.setTimeout(() => {
        setTypingVisible(false);
        setBubbles((prev) => {
          if (prev.some((p) => p.id === msg.id)) return prev;
          return [
            ...prev,
            {
              id: msg.id,
              sender: msg.sender,
              text: personalize(msg.text),
              timeLabel: msg.timeLabel,
            },
          ];
        });

        if (index === pendingMessages.length - 1) {
          if (currentNode.ending) {
            setEndingReady(true);
          } else {
            setChoicesReady(true);
          }
          setIsLocked(false);
        }
      }, elapsed);
      timersRef.current.push(deliverTimer);

      elapsed += 220;
    });

    return () => clearScheduledTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentNodeId, fastMode]);

  // Real-time pressure nudges + calm "Dừng lại để suy nghĩ" coaching tip when user pauses
  useEffect(() => {
    clearNudgeTimers();
    if (
      !currentNode ||
      currentNode.ending ||
      !choicesReady ||
      isLocked ||
      nudgedNodesRef.current.has(currentNode.id)
    ) {
      return;
    }

    const nodeId = currentNode.id;
    const nudgeSeq = getNudgeSequence(scenario.id, currentNode.stepNumber);

    const t1 = window.setTimeout(() => {
      setBubbles((prev) => {
        const id = `nudge1-${nodeId}`;
        if (prev.some((b) => b.id === id)) return prev;
        return [
          ...prev,
          {
            id,
            sender: 'nudge',
            text: nudgeSeq.messages[0],
            timeLabel: '',
            nudgeLevel: 1,
          },
        ];
      });
    }, NUDGE_TIMING_MS.first);

    const t2 = window.setTimeout(() => {
      setBubbles((prev) => {
        const id = `nudge2-${nodeId}`;
        if (prev.some((b) => b.id === id)) return prev;
        return [
          ...prev,
          {
            id,
            sender: 'nudge',
            text: nudgeSeq.messages[1],
            timeLabel: '',
            nudgeLevel: 2,
          },
        ];
      });
    }, NUDGE_TIMING_MS.second);

    const t3 = window.setTimeout(() => {
      nudgedNodesRef.current.add(nodeId);
      setBubbles((prev) => {
        const id = `pause-tip-${nodeId}`;
        if (prev.some((b) => b.id === id)) return prev;
        return [
          ...prev,
          {
            id,
            sender: 'pause-tip',
            text: nudgeSeq.pauseText,
            timeLabel: '',
            feedbackLabel: nudgeSeq.pauseTitle,
          },
        ];
      });
    }, NUDGE_TIMING_MS.pauseTip);

    nudgeTimersRef.current = [t1, t2, t3];
    return () => clearNudgeTimers();
  }, [currentNode, choicesReady, isLocked, scenario.id]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [bubbles.length, typingVisible, choicesReady, endingReady]);

  const handleRevealImmediately = () => {
    if (!currentNode) return;
    clearScheduledTimers();
    setTypingVisible(false);
    setBubbles((prev) => {
      const existingIds = new Set(prev.map((p) => p.id));
      const toAdd = currentNode.messages
        .filter((m) => !existingIds.has(m.id))
        .map((m) => ({
          id: m.id,
          sender: m.sender,
          text: personalize(m.text),
          timeLabel: m.timeLabel,
        }));
      return [...prev, ...toAdd];
    });
    if (currentNode.ending) {
      setEndingReady(true);
    } else {
      setChoicesReady(true);
    }
    setIsLocked(false);
  };

  const handleSelectChoice = (choice: ChoiceOption) => {
    if (!currentNode || isLocked) return;
    clearNudgeTimers();
    setIsLocked(true);
    setChoicesReady(false);

    const record = buildDecisionRecord(currentNode, choice);
    const nextHistory = [...history, record];
    const meta = getFeedbackMeta(choice.safetyLevel);

    setBubbles((prev) => [
      ...prev,
      {
        id: `user-${currentNode.id}-${choice.id}`,
        sender: 'user',
        text: choice.text,
        timeLabel: choice.timeLabel,
        safetyLevel: choice.safetyLevel,
      },
      {
        id: `feedback-${currentNode.id}-${choice.id}`,
        sender: 'feedback',
        text: choice.feedbackExplanation,
        timeLabel: '',
        safetyLevel: choice.safetyLevel,
        feedbackLabel: meta.calloutLabel,
      },
    ]);

    const rawTargetNode = getNodeById(scenario, choice.nextNodeId);
    const resolvedTargetNode = rawTargetNode
      ? resolveEndingNode(scenario, rawTargetNode, nextHistory)
      : undefined;
    const nextNodeId = resolvedTargetNode?.id ?? choice.nextNodeId;

    setHistory(nextHistory);
    setCurrentNodeId(nextNodeId);

    onSessionChange({
      scenarioId: scenario.id,
      currentNodeId: nextNodeId,
      history: nextHistory,
      startedAt: initialSession.startedAt,
      playerName,
    });
  };

  const handleFinish = () => {
    if (!currentNode || !currentNode.ending) return;
    onComplete(history, resolveEndingNode(scenario, currentNode, history));
  };

  const stepDisplay = currentNode?.ending
    ? scenario.estimatedSteps
    : currentNode?.stepNumber ?? 1;

  const progressRatio = Math.min(
    100,
    Math.round((stepDisplay / scenario.estimatedSteps) * 100)
  );

  const liveSafety = computeLiveSafetyPercent(history);
  const safetyBarColor =
    liveSafety >= 70
      ? 'bg-safe'
      : liveSafety >= 45
        ? 'bg-caution'
        : 'bg-crimson';
  const safetyTextColor =
    liveSafety >= 70
      ? 'text-safe'
      : liveSafety >= 45
        ? 'text-caution'
        : 'text-crimson';

  return (
    <div className="animate-view-enter mx-auto max-w-6xl px-3 py-4 sm:px-6 lg:px-8 lg:py-6">
      {/* Top Action Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white cursor-pointer transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Thoát</span>
          </button>
          <span className="hidden text-xs font-semibold text-white/75 sm:inline">
            {scenario.shortTitle} · Bước{' '}
            <span className="font-mono tabular-nums text-white">
              {stepDisplay}/{scenario.estimatedSteps}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFastMode((prev) => !prev)}
            aria-pressed={fastMode}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              fastMode
                ? 'bg-white text-navy'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{fastMode ? 'Đang hiện nhanh' : 'Hiện nhanh'}</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-3.5 text-xs font-bold text-white hover:bg-white/25 cursor-pointer whitespace-nowrap transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chơi lại</span>
          </button>
        </div>
      </div>

      {/* Main Split Card */}
      <section
        aria-label="Khung mô phỏng hội thoại nhắn tin"
        className="overflow-hidden rounded-3xl bg-white shadow-xl"
      >
        <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />

        {/* Contact Header */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas-deep px-4 py-3 text-white sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-sm font-bold text-white ${scenario.character.accentBg}`}
            >
              {scenario.character.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold sm:text-[15px]">
                {scenario.character.name}
              </p>
              <p className="truncate text-xs text-white/75">
                {scenario.character.unverifiedNote} · {personalizedRole}
              </p>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums text-white">
              {stepDisplay}/{scenario.estimatedSteps}
            </span>
          </div>
        </div>

        {/* Live Safety Meter Strip */}
        <div className="flex items-center gap-3 border-b border-line bg-white px-4 py-2.5 sm:px-6">
          <Shield className={`h-4 w-4 shrink-0 ${safetyTextColor}`} aria-hidden="true" />
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-surface-subtle"
            role="progressbar"
            aria-label="Mức độ an toàn hiện tại"
            aria-valuenow={liveSafety}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${safetyBarColor}`}
              style={{ width: `${liveSafety}%` }}
            />
          </div>
          <span className={`shrink-0 text-xs font-extrabold ${safetyTextColor}`}>
            An toàn <span className="font-mono tabular-nums">{liveSafety}%</span>
          </span>
        </div>

        {/* 2-Column Split Body (stacked on mobile) */}
        <div className="grid lg:grid-cols-12">
          {/* Left: Dotted Message Stream */}
          <div
            className="chat-dot-bg flex flex-col gap-3 overflow-y-auto px-4 py-5 sm:px-6 lg:col-span-7"
            style={{ height: 'clamp(340px, 60vh, 540px)' }}
            aria-live="polite"
          >
            {bubbles.map((bubble) => {
              if (bubble.sender === 'system') {
                return (
                  <div
                    key={bubble.id}
                    className="animate-msg-enter mx-auto max-w-lg rounded-2xl border border-line bg-white px-4 py-3 text-center text-xs leading-relaxed text-ink-muted shadow-xs"
                  >
                    {bubble.text}
                  </div>
                );
              }

              if (bubble.sender === 'pause-tip') {
                return (
                  <div
                    key={bubble.id}
                    role="note"
                    data-testid="pause-tip-card"
                    className="animate-msg-enter flex max-w-[94%] items-start gap-2.5 rounded-2xl border border-trust/35 bg-trust-soft px-4 py-3 text-xs leading-relaxed text-ink shadow-xs sm:max-w-[88%] sm:text-[13px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-trust text-white"
                    >
                      <Pause className="h-3 w-3 fill-current" />
                    </span>
                    <p>
                      <strong className="font-extrabold text-trust">
                        {bubble.feedbackLabel}
                      </strong>
                      <span aria-hidden="true" className="mx-1.5 text-ink-quiet">
                        –
                      </span>
                      <span>{bubble.text}</span>
                    </p>
                  </div>
                );
              }

              if (bubble.sender === 'nudge') {
                const isUrgent = bubble.nudgeLevel === 2;
                return (
                  <div
                    key={bubble.id}
                    data-testid={`nudge-bubble-${bubble.nudgeLevel ?? 1}`}
                    className="animate-msg-enter flex items-end gap-2.5 justify-start"
                  >
                    <div
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${scenario.character.accentBg}`}
                    >
                      {scenario.character.initials}
                    </div>
                    <div
                      className={`max-w-[82%] rounded-2xl rounded-bl-md border px-4 py-2.5 text-sm leading-relaxed shadow-xs sm:max-w-[78%] ${
                        isUrgent
                          ? 'border-crimson/55 bg-risky-soft/45 font-medium text-ink'
                          : 'border-crimson/35 bg-white text-ink'
                      }`}
                    >
                      <p>{bubble.text}</p>
                    </div>
                  </div>
                );
              }

              if (bubble.sender === 'feedback' && bubble.safetyLevel) {
                const meta = getFeedbackMeta(bubble.safetyLevel);
                const FeedbackIcon = meta.isSafe ? CheckCircle2 : XCircle;
                return (
                  <div
                    key={bubble.id}
                    role="status"
                    className={`animate-msg-enter mx-auto flex max-w-[94%] items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs leading-relaxed shadow-xs sm:max-w-[88%] sm:text-[13px] ${meta.calloutClass}`}
                  >
                    <FeedbackIcon
                      className={`mt-0.5 h-4 w-4 shrink-0 ${meta.iconClass}`}
                      aria-hidden="true"
                    />
                    <p>
                      <strong className={`font-extrabold ${meta.labelClass}`}>
                        {bubble.feedbackLabel ?? meta.calloutLabel}
                      </strong>
                      <span aria-hidden="true" className="mx-1.5 text-ink-quiet">
                        –
                      </span>
                      <span>{bubble.text}</span>
                    </p>
                  </div>
                );
              }

              const isUser = bubble.sender === 'user';
              const userMeta =
                isUser && bubble.safetyLevel
                  ? getFeedbackMeta(bubble.safetyLevel)
                  : null;
              const BadgeIcon = userMeta?.isSafe ? Check : X;
              return (
                <div
                  key={bubble.id}
                  className={`animate-msg-enter flex items-end gap-2.5 ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {!isUser && (
                    <div
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${scenario.character.accentBg}`}
                    >
                      {scenario.character.initials}
                    </div>
                  )}
                  <div
                    className={`max-w-[84%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs sm:max-w-[78%] ${
                      isUser
                        ? 'rounded-br-md bg-navy text-white'
                        : 'rounded-bl-md border border-line bg-white text-ink'
                    }`}
                  >
                    <p>{bubble.text}</p>
                    <div
                      className={`mt-1.5 flex items-center gap-2 ${
                        userMeta ? 'justify-between' : 'justify-end'
                      }`}
                    >
                      {userMeta && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-extrabold tracking-wide shadow-xs ${userMeta.badgeClass}`}
                        >
                          <BadgeIcon className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                          <span>{userMeta.badgeText}</span>
                        </span>
                      )}
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isUser ? 'text-white/70' : 'text-ink-quiet'
                        }`}
                      >
                        {bubble.timeLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {typingVisible && (
              <div className="animate-msg-enter flex items-end gap-2.5">
                <div
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${scenario.character.accentBg}`}
                >
                  {scenario.character.initials}
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3 shadow-xs">
                  <div className="flex items-center gap-1" aria-label="Đối phương đang nhập tin nhắn">
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-quiet" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-quiet" />
                    <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-quiet" />
                  </div>
                  <button
                    type="button"
                    onClick={handleRevealImmediately}
                    className="ml-2 text-[11px] font-bold text-trust hover:underline cursor-pointer"
                  >
                    Hiện ngay
                  </button>
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Right: Choices & Guidance Panel */}
          <aside className="flex flex-col justify-between border-t border-line bg-white p-4 sm:p-6 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              {/* Step progress mini strip */}
              <div className="mb-4 flex items-center justify-between text-xs font-bold text-ink-quiet">
                <span>Tiến độ tình huống</span>
                <span className="font-mono tabular-nums text-navy">
                  {stepDisplay}/{scenario.estimatedSteps}
                </span>
              </div>
              <div
                className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle"
                role="progressbar"
                aria-label="Tiến độ tình huống"
                aria-valuenow={progressRatio}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${theme.topBar}`}
                  style={{ width: `${progressRatio}%` }}
                />
              </div>

              {currentNode?.ending && endingReady ? (
                <div className="flex flex-col items-center gap-4 rounded-2xl bg-surface-subtle/70 px-5 py-8 text-center">
                  <p className="font-display text-lg font-extrabold text-navy">
                    {currentNode.ending.headline}
                  </p>
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white hover:bg-crimson-hover cursor-pointer transition-colors"
                  >
                    <Shield className="h-4 w-4" aria-hidden="true" />
                    <span>Xem kết quả</span>
                  </button>
                </div>
              ) : choicesReady && displayedChoices.length > 0 ? (
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-quiet">
                    Chọn câu trả lời
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {displayedChoices.map((choice, idx) => (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={isLocked}
                        onClick={() => handleSelectChoice(choice)}
                        className="flex min-h-[48px] w-full items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-left text-sm leading-snug text-ink shadow-xs transition-colors duration-150 hover:border-navy hover:bg-trust-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-60"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-trust-soft font-mono text-xs font-bold text-navy">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{choice.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 py-12 text-center text-sm text-ink-quiet">
                  <MessageSquare className="h-5 w-5 text-ink-quiet/70" aria-hidden="true" />
                  <p>Đọc tin nhắn rồi chọn cách trả lời...</p>
                  <button
                    type="button"
                    onClick={handleRevealImmediately}
                    className="text-xs font-bold text-navy hover:underline cursor-pointer"
                  >
                    Bỏ qua chờ
                  </button>
                </div>
              )}
            </div>

            <p className="mt-5 border-t border-line pt-3.5 text-xs leading-relaxed text-ink-quiet">
              Ghi nhớ nhanh: bạn luôn có quyền dừng lại, không trả lời ngay và kiểm chứng bên ngoài.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
