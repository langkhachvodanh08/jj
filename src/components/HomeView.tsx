import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import type { Scenario, ScenarioProgress } from '../types/scenario';
import { DEFAULT_THEME, SCENARIO_THEME } from '../utils/cardTheme';

interface HomeViewProps {
  scenarios: Scenario[];
  progressMap: Record<string, ScenarioProgress>;
  onStartExperience: () => void;
  onSelectScenario: (scenarioId: string) => void;
  onOpenHandbook: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_companion_shield_1797762268510.jpg';

export function HomeView({
  scenarios,
  progressMap,
  onStartExperience,
  onSelectScenario,
  onOpenHandbook,
}: HomeViewProps) {
  const [heroError, setHeroError] = useState(false);

  return (
    <div className="animate-view-enter relative overflow-hidden">
      {/* Subtle geometric crimson edge blocks echoing the campaign reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block"
      >
        <div className="absolute -left-6 top-44 h-24 w-16 bg-crimson" />
        <div className="absolute right-24 top-0 h-20 w-16 bg-crimson" />
        <div className="absolute -right-5 top-[420px] h-28 w-14 bg-crimson" />
        <div className="absolute bottom-24 left-10 h-16 w-16 bg-crimson opacity-90" />
      </div>

      {/* Minimalist Bold Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.25rem,5vw,3.85rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              <span className="block">CÙNG</span>
              <span className="mt-2 inline-block rounded-xl bg-white px-4 py-1 text-crimson">
                ĐỒNG HÀNH
              </span>
            </h1>

            <p className="mt-5 max-w-xl font-display text-lg font-bold tracking-wide text-white sm:text-xl">
              Hiểu để nhận diện – Bình tĩnh để bảo vệ mình
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartExperience}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold text-white transition-colors duration-150 hover:bg-crimson-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Bắt đầu ngay</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenHandbook}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-navy transition-colors duration-150 hover:bg-blue-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <BookOpen className="h-4 w-4 text-navy" aria-hidden="true" />
                <span>Cẩm nang</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border-4 border-white/20 bg-white shadow-xl">
              {heroError ? (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-trust-soft text-navy">
                  <ShieldCheck className="h-12 w-12" aria-hidden="true" />
                  <p className="font-display text-base font-bold">CÙNG ĐỒNG HÀNH</p>
                </div>
              ) : (
                <img
                  src={HERO_IMAGE}
                  alt="Minh họa mọi người bình tĩnh kiểm tra tin nhắn cùng nhau"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Scenario Grid — Clean White Cards matching reference */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pb-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-white/90 sm:text-sm">
            <span>NHẬN DIỆN</span>
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
              <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
              <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
            </span>
            <span>KHÔNG HOẢNG LOẠN</span>
          </div>

          <h2 className="mt-4 flex flex-wrap items-center justify-center gap-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span>CHỌN</span>
            <span className="rounded-xl bg-white px-4 py-1 text-crimson">
              TÌNH HUỐNG
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {scenarios.slice(0, 4).map((scenario) => {
            const theme = SCENARIO_THEME[scenario.id] ?? DEFAULT_THEME;
            const CardIcon = theme.Icon;
            const prog = progressMap[scenario.id];

            return (
              <div
                key={scenario.id}
                className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition-transform duration-150 hover:-translate-y-1"
              >
                <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${theme.iconBg} ${theme.iconColor}`}
                    >
                      <CardIcon className="h-5 w-5" aria-hidden={true} />
                    </div>
                    <span
                      className={`text-xs font-bold tracking-wide uppercase ${theme.kickerText}`}
                    >
                      {scenario.topicLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-extrabold uppercase tracking-tight text-navy">
                    {scenario.shortTitle}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {theme.shortDesc}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectScenario(scenario.id)}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-bold text-white transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${theme.btnBg} ${theme.btnHover}`}
                    >
                      <span>{prog ? 'Chơi lại' : 'Thử ngay'}</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {prog ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-safe">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span className="font-mono tabular-nums">
                          {prog.bestScore}/100
                        </span>
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-medium tabular-nums text-ink-quiet">
                        ~{scenario.durationMinutes} phút
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <button
            type="button"
            onClick={onStartExperience}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-extrabold text-navy shadow-md transition-colors hover:bg-blue-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Khám phá đủ {scenarios.length} tình huống</span>
            <ChevronRight className="h-4 w-4 text-crimson" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
