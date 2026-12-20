import { useRef } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  PhoneCall,
  Trash2,
} from 'lucide-react';
import type { Scenario, ScenarioProgress } from '../types/scenario';
import { GOLDEN_PRINCIPLES, PUBLIC_CHANNELS } from '../data/scenarios';
import { computeOverallProgress } from '../utils/engine';
import { DEFAULT_THEME, SCENARIO_THEME } from '../utils/cardTheme';

interface HandbookViewProps {
  scenarios: Scenario[];
  progressMap: Record<string, ScenarioProgress>;
  onSelectScenario: (scenarioId: string) => void;
  onResetProgress: () => void;
}

export function HandbookView({
  scenarios,
  progressMap,
  onSelectScenario,
  onResetProgress,
}: HandbookViewProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const stats = computeOverallProgress(scenarios, progressMap);

  return (
    <div className="animate-view-enter mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Progress Section */}
      <section id="tien-trinh" className="scroll-mt-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="flex flex-wrap items-center gap-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span>TIẾN TRÌNH &</span>
            <span className="rounded-xl bg-white px-4 py-1 text-crimson">
              CẨM NANG
            </span>
          </h1>
          {stats.completedCount > 0 && (
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-white/15 px-4 text-xs font-bold text-white hover:bg-crimson cursor-pointer transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xóa dữ liệu</span>
            </button>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <p className="text-xs font-semibold text-ink-quiet">Đã hoàn thành</p>
            <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-navy">
              {stats.completedCount}/{stats.totalScenarios}
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <p className="text-xs font-semibold text-ink-quiet">Điểm trung bình</p>
            <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-navy">
              {stats.averageScore !== null ? `${stats.averageScore}/100` : '—'}
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <p className="text-xs font-semibold text-ink-quiet">Dấu hiệu đã mở</p>
            <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-navy">
              {stats.unlockedRedFlagsCount}/{stats.totalRedFlagsCount}
            </p>
          </div>
        </div>
      </section>

      {/* Golden Principles */}
      <section id="cam-nang" className="mt-10 scroll-mt-24 grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
          <div className="h-1.5 w-full bg-crimson" aria-hidden="true" />
          <div className="p-6">
            <h2 className="font-display text-lg font-extrabold uppercase text-navy">
              3 điều chậm lại
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              {GOLDEN_PRINCIPLES.slow.map((item) => (
                <li key={item.index} className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-crimson mt-0.5 shrink-0">
                    {item.index}
                  </span>
                  <span>
                    <strong className="font-bold text-ink">{item.title}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
          <div className="h-1.5 w-full bg-safe" aria-hidden="true" />
          <div className="p-6">
            <h2 className="font-display text-lg font-extrabold uppercase text-navy">
              3 cách kiểm chứng
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              {GOLDEN_PRINCIPLES.verify.map((item) => (
                <li key={item.index} className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-safe mt-0.5 shrink-0">
                    {item.index}
                  </span>
                  <span>
                    <strong className="font-bold text-ink">{item.title}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Unlocked Warning Signs */}
      <section className="mt-10 grid gap-5 sm:grid-cols-2">
        {scenarios.map((scenario) => {
          const theme = SCENARIO_THEME[scenario.id] ?? DEFAULT_THEME;
          const prog = progressMap[scenario.id];
          return (
            <div
              key={scenario.id}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-extrabold uppercase text-navy">
                    {scenario.shortTitle}
                  </h3>
                  {prog ? (
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums text-safe">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {prog.bestScore}/100
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-quiet">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      Chưa mở
                    </span>
                  )}
                </div>

                {prog ? (
                  <ul className="mt-3 flex-1 space-y-2 text-sm text-ink-muted">
                    {scenario.redFlags.map((flag) => (
                      <li key={flag.title}>• {flag.title}</li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4 flex flex-1 items-end">
                    <button
                      type="button"
                      onClick={() => onSelectScenario(scenario.id)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-bold text-white cursor-pointer ${theme.btnBg} ${theme.btnHover}`}
                    >
                      <span>Thử ngay để mở khóa</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Public Reporting Channels */}
      <section className="mt-10 rounded-3xl bg-white p-6 shadow-lg sm:p-7">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-5 w-5 text-crimson" aria-hidden="true" />
          <h2 className="font-display text-base font-extrabold uppercase text-navy">
            Kênh hỗ trợ chính thống
          </h2>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {PUBLIC_CHANNELS.map((ch) => (
            <div key={ch.value} className="rounded-2xl bg-surface-subtle p-4">
              <p className="text-xs font-semibold text-ink-quiet">{ch.title}</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-navy">
                {ch.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reset Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="reset-dialog-title"
        className="m-auto max-w-md rounded-3xl bg-white p-6 text-navy shadow-2xl backdrop:bg-canvas-deep/65"
      >
        <h3 id="reset-dialog-title" className="font-display text-lg font-extrabold">
          Xóa dữ liệu luyện tập?
        </h3>
        <p className="mt-2 text-sm text-ink-muted">
          Toàn bộ tiến trình và điểm nhận thức lưu trên trình duyệt này sẽ được
          đặt lại về ban đầu.
        </p>
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="h-10 rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy hover:bg-surface-subtle cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => {
              onResetProgress();
              dialogRef.current?.close();
            }}
            className="h-10 rounded-full bg-crimson px-5 text-sm font-bold text-white hover:bg-crimson-hover cursor-pointer"
          >
            Xóa ngay
          </button>
        </div>
      </dialog>
    </div>
  );
}
