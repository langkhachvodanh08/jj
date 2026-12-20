import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Lock,
  Play,
  RotateCcw,
  User,
} from 'lucide-react';
import type {
  ActiveSession,
  Scenario,
  ScenarioProgress,
} from '../types/scenario';
import { DEFAULT_THEME, SCENARIO_THEME } from '../utils/cardTheme';
import {
  MAX_PLAYER_NAME_LENGTH,
  formatPlayerText,
  sanitizePlayerName,
} from '../utils/engine';

interface BriefingViewProps {
  scenario: Scenario;
  savedPlayerName?: string;
  progress?: ScenarioProgress;
  activeSession?: ActiveSession;
  onBack: () => void;
  onStartFresh: (playerName: string) => void;
  onResume: (playerName: string) => void;
}

export function BriefingView({
  scenario,
  savedPlayerName,
  progress,
  activeSession,
  onBack,
  onStartFresh,
  onResume,
}: BriefingViewProps) {
  const theme = SCENARIO_THEME[scenario.id] ?? DEFAULT_THEME;
  const CardIcon = theme.Icon;

  const initialName = activeSession?.playerName ?? savedPlayerName ?? '';
  const [nameInput, setNameInput] = useState(initialName);
  const [nameError, setNameError] = useState('');

  const previewRole = formatPlayerText(
    scenario.userRole,
    nameInput,
    scenario.defaultPlayerName
  );

  const validateAndSubmit = (mode: 'fresh' | 'resume') => {
    const clean = sanitizePlayerName(nameInput);
    if (!clean) {
      setNameError('Vui lòng nhập tên xưng hô để hòa nhập cùng nhân vật.');
      return;
    }
    setNameError('');
    if (mode === 'resume') {
      onResume(clean);
    } else {
      onStartFresh(clean);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    validateAndSubmit(activeSession ? 'resume' : 'fresh');
  };

  const handleUseDefaultName = () => {
    setNameInput(scenario.defaultPlayerName);
    setNameError('');
  };

  return (
    <div className="animate-view-enter mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white cursor-pointer transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Chọn tình huống khác</span>
      </button>

      <div className="mt-6 overflow-hidden rounded-3xl bg-white shadow-xl">
        <div className={`h-2 w-full ${theme.topBar}`} aria-hidden="true" />
        <form onSubmit={handleFormSubmit} noValidate className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${theme.iconBg} ${theme.iconColor}`}
              >
                <CardIcon className="h-5 w-5" aria-hidden={true} />
              </div>
              <span
                className={`text-xs font-bold uppercase tracking-wide ${theme.kickerText}`}
              >
                {scenario.topicLabel} · {scenario.difficulty}
              </span>
            </div>
            {progress && (
              <span className="font-mono text-xs font-semibold tabular-nums text-safe">
                Cao nhất {progress.bestScore}/100
              </span>
            )}
          </div>

          <h1 className="mt-5 font-display text-2xl font-extrabold text-navy sm:text-3xl">
            {scenario.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
            {scenario.openingContext}
          </p>

          {/* Player Name Input */}
          <div className="mt-6 rounded-2xl border border-line bg-surface-subtle/70 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="player-name-input"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy"
              >
                <User className="h-4 w-4 text-trust" aria-hidden="true" />
                <span>Nhập tên xưng hô của bạn</span>
              </label>
              <button
                type="button"
                onClick={handleUseDefaultName}
                className="text-xs font-semibold text-trust hover:underline cursor-pointer"
              >
                Dùng tên “{scenario.defaultPlayerName}”
              </button>
            </div>
            <input
              id="player-name-input"
              type="text"
              value={nameInput}
              maxLength={MAX_PLAYER_NAME_LENGTH}
              placeholder={`Ví dụ: ${Array.from(
                new Set([scenario.defaultPlayerName, 'An', 'Minh', 'Lan'])
              )
                .slice(0, 3)
                .join(', ')}...`}
              autoComplete="nickname"
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? 'player-name-error' : 'player-name-hint'}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (nameError) setNameError('');
              }}
              className={`mt-2.5 h-11 w-full rounded-xl border bg-white px-4 text-sm font-medium text-ink placeholder:text-ink-quiet/70 focus:outline-none focus:ring-2 ${
                nameError
                  ? 'border-risky focus:border-risky focus:ring-risky/25'
                  : 'border-line focus:border-navy focus:ring-navy/15'
              }`}
            />
            {nameError ? (
              <p
                id="player-name-error"
                role="alert"
                className="mt-2 text-xs font-semibold text-risky"
              >
                {nameError}
              </p>
            ) : (
              <p id="player-name-hint" className="mt-2 text-xs text-ink-quiet">
                Tên hoặc biệt danh chỉ dùng để xưng hô trong hội thoại, lưu cục
                bộ trên trình duyệt của bạn.
              </p>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-surface-subtle p-4">
              <p className="text-xs font-semibold text-ink-quiet">Vai của bạn</p>
              <p className="mt-1 text-sm font-bold text-navy">{previewRole}</p>
            </div>
            <div className="rounded-2xl bg-surface-subtle p-4">
              <p className="text-xs font-semibold text-ink-quiet">Người nhắn tin</p>
              <p className="mt-1 text-sm font-bold text-navy">
                {scenario.character.name}
              </p>
            </div>
          </div>

          <p className="mt-5 flex items-center gap-1.5 text-xs text-ink-quiet">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Hội thoại giả lập — không thu thập mật khẩu, OTP hay thông tin thật.</span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {activeSession ? (
              <>
                <button
                  type="submit"
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-bold text-white cursor-pointer transition-colors ${theme.btnBg} ${theme.btnHover}`}
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Tiếp tục hội thoại</span>
                </button>
                <button
                  type="button"
                  onClick={() => validateAndSubmit('fresh')}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy hover:bg-surface-subtle cursor-pointer transition-colors"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Chơi lại</span>
                </button>
              </>
            ) : (
              <button
                type="submit"
                className={`inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-bold text-white cursor-pointer transition-colors ${theme.btnBg} ${theme.btnHover}`}
              >
                <span>Bắt đầu hội thoại</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
