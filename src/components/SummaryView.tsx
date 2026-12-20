import { useState } from 'react';
import {
  AlertTriangle,
  ChevronRight,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { EvaluationResult, Scenario, SkillKey } from '../types/scenario';
import { SKILL_META } from '../data/scenarios';

interface SummaryViewProps {
  scenario: Scenario;
  playerName?: string;
  evaluation: EvaluationResult;
  nextScenario?: Scenario;
  onReplay: () => void;
  onNextScenario: (scenarioId: string) => void;
  onBackToTopics: () => void;
}

const SKILL_ORDER: SkillKey[] = [
  'recognition',
  'composure',
  'verification',
  'protection',
];

export function SummaryView({
  scenario,
  playerName,
  evaluation,
  nextScenario,
  onReplay,
  onNextScenario,
  onBackToTopics,
}: SummaryViewProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const OutcomeIcon =
    evaluation.endingType === 'safe'
      ? ShieldCheck
      : evaluation.endingType === 'partial'
        ? AlertTriangle
        : ShieldAlert;

  const outcomeTone =
    evaluation.endingType === 'safe'
      ? 'bg-safe-soft text-safe'
      : evaluation.endingType === 'partial'
        ? 'bg-caution-soft text-caution'
        : 'bg-risky-soft text-risky';

  const topStrip =
    evaluation.endingType === 'safe'
      ? 'bg-safe'
      : evaluation.endingType === 'partial'
        ? 'bg-caution'
        : 'bg-crimson';

  const safetyMeta = {
    safe: { label: 'An toàn', className: 'text-safe', icon: CheckCircle2 },
    caution: { label: 'Chưa an toàn', className: 'text-caution', icon: XCircle },
    risky: { label: 'Nguy hiểm', className: 'text-risky', icon: XCircle },
  };

  return (
    <div className="animate-view-enter mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Main Score Card */}
      <section className="overflow-hidden rounded-3xl bg-white shadow-xl">
        <div className={`h-2 w-full ${topStrip}`} aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ${outcomeTone}`}
              >
                <OutcomeIcon className="h-4 w-4" aria-hidden="true" />
                <span>{evaluation.outcomeLabel}</span>
              </div>

              <h1 className="mt-4 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                {playerName
                  ? `${playerName}, ${evaluation.endingHeadline.charAt(0).toLowerCase()}${evaluation.endingHeadline.slice(1)}`
                  : evaluation.endingHeadline}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {evaluation.keyTakeaway}
              </p>
            </div>

            <div className="shrink-0 rounded-2xl bg-surface-subtle p-5 text-center md:min-w-[168px]">
              <p className="text-xs font-semibold text-ink-quiet">Điểm nhận thức</p>
              <p className="mt-1 font-mono text-4xl font-extrabold tabular-nums text-navy">
                {evaluation.totalScore}
                <span className="text-base font-semibold text-ink-quiet">/100</span>
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-ink-muted">
                {evaluation.safeCount} an toàn · {evaluation.cautionCount + evaluation.riskyCount} cần lưu ý
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            {SKILL_ORDER.map((skillKey) => {
              const value = evaluation.skillScores[skillKey];
              const meta = SKILL_META[skillKey];
              return (
                <div key={skillKey}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-bold text-navy">{meta.label}</span>
                    <span className="font-mono text-xs font-bold tabular-nums text-trust">
                      {value}/100
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      className="h-full rounded-full bg-navy transition-all duration-300"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Step-by-step Review */}
      <section className="mt-6 rounded-3xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="font-display text-lg font-extrabold uppercase text-navy">
          Xem lại lựa chọn
        </h2>
        <div className="mt-4 divide-y divide-line">
          {evaluation.timeline.map((step, index) => {
            const meta = safetyMeta[step.safetyLevel];
            const StepIcon = meta.icon;
            return (
              <div key={`${step.nodeId}-${step.choiceId}`} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold">
                  <span className="font-mono tabular-nums text-ink-quiet">
                    Bước {index + 1}
                  </span>
                  <span aria-hidden="true" className="text-ink-quiet">·</span>
                  <span className={`inline-flex items-center gap-1 ${meta.className}`}>
                    <StepIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{meta.label}</span>
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-ink">
                  “{step.choiceText}”
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  {step.feedbackExplanation}
                </p>
                {step.saferAlternative && (
                  <p className="mt-2 rounded-xl bg-trust-soft px-3.5 py-2 text-xs font-medium text-navy">
                    <strong className="font-bold">Gợi ý tốt hơn:</strong>{' '}
                    {step.saferAlternative}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Red flags & Checklist */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-6 shadow-lg">
          <h2 className="font-display text-base font-extrabold uppercase text-navy">
            Dấu hiệu cần nhớ
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            {scenario.redFlags.map((flag, i) => (
              <li key={flag.title} className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-crimson mt-0.5 shrink-0">
                  0{i + 1}
                </span>
                <span>
                  <strong className="font-bold text-ink">{flag.title}</strong>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-lg">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-crimson" aria-hidden="true" />
            <h2 className="font-display text-base font-extrabold uppercase text-navy">
              Checklist phòng tránh
            </h2>
          </div>
          <div className="mt-4 space-y-2">
            {scenario.preventionChecklist.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <label
                  key={item}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed transition-colors ${
                    checked
                      ? 'border-safe/30 bg-safe-soft text-ink'
                      : 'border-line bg-surface-subtle/60 text-ink-muted hover:text-ink'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCheck(idx)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#047857]"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </section>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-navy hover:bg-blue-50 cursor-pointer transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại nhánh khác</span>
          </button>
          <button
            type="button"
            onClick={onBackToTopics}
            className="inline-flex h-11 items-center rounded-full bg-white/15 px-5 text-sm font-bold text-white hover:bg-white/25 cursor-pointer transition-colors"
          >
            Danh sách tình huống
          </button>
        </div>

        {nextScenario && (
          <button
            type="button"
            onClick={() => onNextScenario(nextScenario.id)}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-crimson px-6 text-sm font-bold text-white hover:bg-crimson-hover cursor-pointer transition-colors"
          >
            <span>Tiếp theo: {nextScenario.shortTitle}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
