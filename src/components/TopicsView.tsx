import { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  GitBranch,
  Maximize2,
  MessageCircle,
  Minimize2,
  PauseCircle,
  Phone,
  RotateCcw,
  Shuffle,
  Star,
  Video,
  X,
} from 'lucide-react';
import type {
  ActiveSession,
  Scenario,
  ScenarioProgress,
} from '../types/scenario';
import {
  computeOverallProgress,
  filterScenarios,
  type TopicFilter,
} from '../utils/engine';
import { DEFAULT_THEME, SCENARIO_THEME } from '../utils/cardTheme';
import {
  ALL_FILTER_META,
  SCENARIO_CATEGORIES,
  countTotalChoices,
  getScenarioCategoryId,
  getScenarioMediaFlag,
  getScenariosByCategory,
  isBranchingScenario,
  pickRandomScenario,
  type CategoryId,
  type CategoryMeta,
} from '../utils/categories';

interface TopicsViewProps {
  scenarios: Scenario[];
  playerName?: string;
  progressMap: Record<string, ScenarioProgress>;
  activeSessions: Record<string, ActiveSession>;
  onSelectScenario: (scenarioId: string) => void;
  onBackHome: () => void;
  onOpenHandbook: () => void;
}

interface ScenarioCardProps {
  scenario: Scenario;
  progress?: ScenarioProgress;
  session?: ActiveSession;
  onSelect: (scenarioId: string) => void;
  fullWidth?: boolean;
}

function ScenarioCard({
  scenario,
  progress,
  session,
  onSelect,
  fullWidth = false,
}: ScenarioCardProps) {
  const theme = SCENARIO_THEME[scenario.id] ?? DEFAULT_THEME;
  const CardIcon = theme.Icon;
  const branching = isBranchingScenario(scenario);
  const totalChoices = countTotalChoices(scenario);
  const mediaFlag = getScenarioMediaFlag(scenario);

  return (
    <button
      type="button"
      onClick={() => onSelect(scenario.id)}
      data-testid={`scenario-card-${scenario.id}`}
      className={`group flex flex-col overflow-hidden rounded-[20px] bg-white text-left shadow-[0_8px_24px_rgba(8,22,68,0.28)] transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
        fullWidth ? 'w-full' : 'w-[238px] shrink-0 snap-start sm:w-[248px]'
      }`}
    >
      <div className={`h-[5px] w-full ${theme.topBar}`} aria-hidden="true" />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${theme.iconBg} ${theme.iconColor}`}
          >
            <CardIcon className="h-5 w-5" aria-hidden={true} />
          </div>

          {session ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-amber-700 whitespace-nowrap shrink-0">
              <PauseCircle className="h-3 w-3" aria-hidden="true" />
              <span>Đang dở</span>
            </span>
          ) : progress ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700 tabular-nums whitespace-nowrap shrink-0">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>{progress.bestScore}</span>
            </span>
          ) : (
            <span className="rounded-full bg-[#E6F8F5] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[#0F766E] whitespace-nowrap shrink-0">
              MỚI
            </span>
          )}
        </div>

        <h3 className="mt-4 min-h-[2.95rem] font-display text-[16.5px] font-extrabold leading-snug text-navy line-clamp-2 group-hover:text-trust transition-colors">
          {scenario.shortTitle}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold text-ink-quiet tabular-nums">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            {branching ? (
              <>
                <GitBranch className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Rẽ nhánh</span>
              </>
            ) : (
              <>
                <Compass className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span>{scenario.estimatedSteps} bước</span>
              </>
            )}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <BookOpen className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>{totalChoices}</span>
          </span>
          {mediaFlag === 'video' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#475569] whitespace-nowrap">
                <Video className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                <span>Video</span>
              </span>
            </>
          )}
          {mediaFlag === 'call' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#E11D48] whitespace-nowrap">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gọi</span>
              </span>
            </>
          )}
        </div>
      </div>
    </button>
  );
}

interface CategoryShelfProps {
  meta: CategoryMeta;
  items: Scenario[];
  progressMap: Record<string, ScenarioProgress>;
  activeSessions: Record<string, ActiveSession>;
  onSelectScenario: (scenarioId: string) => void;
}

function CategoryShelf({
  meta,
  items,
  progressMap,
  activeSessions,
  onSelectScenario,
}: CategoryShelfProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const Icon = meta.Icon;
  const playedCount = items.filter((s) => Boolean(progressMap[s.id])).length;

  const scrollRail = (direction: 'left' | 'right') => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.max(280, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label={meta.label}
      data-testid={`shelf-${meta.id}`}
      className="space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Icon className={`h-5 w-5 shrink-0 ${meta.iconColor}`} aria-hidden={true} />
          <h2 className="truncate font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
            {meta.label}
          </h2>
          <span className="text-xs font-semibold tabular-nums text-white/75 whitespace-nowrap shrink-0">
            {playedCount}/{items.length} đã chơi
          </span>
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label={`Cuộn trái nhóm ${meta.label}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label={`Cuộn phải nhóm ${meta.label}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={railRef}
        className="shelf-scroll flex snap-x gap-4 overflow-x-auto pb-3 pt-0.5 scroll-smooth"
      >
        {items.map((scenario) => (
          <ScenarioCard
            key={scenario.id}
            scenario={scenario}
            progress={progressMap[scenario.id]}
            session={activeSessions[scenario.id]}
            onSelect={onSelectScenario}
          />
        ))}
      </div>
    </section>
  );
}

export function TopicsView({
  scenarios,
  playerName,
  progressMap,
  activeSessions,
  onSelectScenario,
  onBackHome,
  onOpenHandbook,
}: TopicsViewProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [statusFilter, setStatusFilter] = useState<TopicFilter>('all');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stats = computeOverallProgress(scenarios, progressMap);
  const completedIds = useMemo(
    () => new Set(Object.keys(progressMap)),
    [progressMap]
  );

  // Count earned safe/partial stars cleanly from real progress
  const totalStars = useMemo(() => {
    return Object.values(progressMap).reduce((sum, prog) => {
      if (prog.bestEnding === 'safe') return sum + 2;
      if (prog.bestEnding === 'partial') return sum + 1;
      return sum;
    }, 0);
  }, [progressMap]);

  const statusFiltered = useMemo(
    () => filterScenarios(scenarios, progressMap, statusFilter),
    [scenarios, progressMap, statusFilter]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: statusFiltered.length };
    for (const cat of SCENARIO_CATEGORIES) {
      map[cat.id] = statusFiltered.filter(
        (s) => getScenarioCategoryId(s) === cat.id
      ).length;
    }
    return map;
  }, [statusFiltered]);

  const activeCategoryMeta = SCENARIO_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  const visibleGridScenarios = useMemo(() => {
    if (activeCategory === 'all') return statusFiltered;
    return getScenariosByCategory(statusFiltered, activeCategory);
  }, [activeCategory, statusFiltered]);

  const handleToggleFullscreen = () => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().then(
        () => setIsFullscreen(true),
        () => {}
      );
    } else {
      document.exitFullscreen?.().then(
        () => setIsFullscreen(false),
        () => {}
      );
    }
  };

  const handleRandomPick = () => {
    const chosen = pickRandomScenario(statusFiltered.length > 0 ? statusFiltered : scenarios, completedIds);
    onSelectScenario(chosen.id);
  };

  const greetingName = playerName?.trim() || 'bạn';
  const AllIcon = ALL_FILTER_META.Icon;

  return (
    <div className="animate-view-enter relative overflow-hidden">
      {/* Subtle geometric crimson blocks echoing the campaign background */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block"
      >
        <div className="absolute -right-4 top-28 h-24 w-12 bg-crimson" />
        <div className="absolute -right-3 top-[520px] h-20 w-10 bg-crimson" />
        <div className="absolute -left-5 top-[420px] h-24 w-12 bg-crimson/90" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
        {/* Top Banner Header matching reference */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/[0.08] px-5 py-4 backdrop-blur-sm sm:px-6">
          <div className="min-w-0">
            <h1 className="flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">
              <MessageCircle className="h-6 w-6 shrink-0 text-sky-200" aria-hidden="true" />
              <span>Chọn một cuộc trò chuyện</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-white/85">
              Hãy trả lời như khi gặp thật nhé,{' '}
              <strong className="font-bold text-white">{greetingName}!</strong>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className="inline-flex h-9 items-center rounded-full border border-white/20 bg-white/10 px-3.5 font-mono text-xs font-bold tabular-nums text-white"
              aria-label={`Đã chơi ${stats.completedCount} trên ${stats.totalScenarios} tình huống`}
            >
              {stats.completedCount}/{stats.totalScenarios}
            </span>
            <span
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-amber-300/35 bg-white/10 px-3.5 font-mono text-xs font-bold tabular-nums text-white"
              aria-label={`Tổng ${totalStars} sao đạt được`}
            >
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
              <span>{totalStars}</span>
            </span>
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Thu nhỏ màn hình' : 'Toàn màn hình'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Quay về trang chủ"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Action row: Random + real working status toggles + Handbook */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRandomPick}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-extrabold text-[#0F2257] shadow-sm transition-colors hover:bg-[#FDE047] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Ngẫu nhiên</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter((prev) => (prev === 'pending' ? 'all' : 'pending'))
            }
            aria-pressed={statusFilter === 'pending'}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white ${
              statusFilter === 'pending'
                ? 'border-white bg-white text-navy'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <span>Chưa chơi</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter((prev) =>
                prev === 'completed' ? 'all' : 'completed'
              )
            }
            aria-pressed={statusFilter === 'completed'}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white ${
              statusFilter === 'completed'
                ? 'border-white bg-white text-navy'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <span>Đã xong</span>
          </button>

          <button
            type="button"
            onClick={onOpenHandbook}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <BookOpen className="h-4 w-4 text-sky-200" aria-hidden="true" />
            <span>Cẩm nang</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Danh mục tình huống"
          className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
              activeCategory === 'all'
                ? 'border-white bg-white text-navy shadow-sm'
                : 'border-white/25 bg-white/8 text-white hover:bg-white/15'
            }`}
          >
            <AllIcon
              className={`h-3.5 w-3.5 ${activeCategory === 'all' ? 'text-amber-500' : 'text-amber-300'}`}
              aria-hidden={true}
            />
            <span>{ALL_FILTER_META.label}</span>
            <span
              className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                activeCategory === 'all'
                  ? 'bg-[#EEF2FF] text-navy'
                  : 'bg-white/15 text-white'
              }`}
            >
              {categoryCounts.all}
            </span>
          </button>

          {SCENARIO_CATEGORIES.map((cat) => {
            const CatIcon = cat.Icon;
            const active = activeCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  active
                    ? 'border-white bg-white text-navy shadow-sm'
                    : 'border-white/25 bg-white/8 text-white hover:bg-white/15'
                }`}
              >
                <CatIcon
                  className={`h-3.5 w-3.5 ${active ? 'text-trust' : cat.iconColor}`}
                  aria-hidden={true}
                />
                <span>{cat.label}</span>
                <span
                  className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                    active
                      ? 'bg-[#EEF2FF] text-navy'
                      : 'bg-white/15 text-white'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Content: Empty state OR Stacked Category Shelves OR Single-Category Grid */}
        {visibleGridScenarios.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
            <p className="font-display text-lg font-bold text-navy">
              {statusFilter === 'completed'
                ? 'Chưa có tình huống nào hoàn thành ở mục này'
                : 'Bạn đã hoàn thành hết các tình huống ở mục này'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setStatusFilter('all');
              }}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-crimson px-5 text-sm font-bold text-white hover:bg-crimson-hover cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Xem tất cả {scenarios.length} tình huống</span>
            </button>
          </div>
        ) : activeCategory === 'all' ? (
          <div className="mt-7 space-y-8 pb-8">
            {SCENARIO_CATEGORIES.map((cat) => {
              const items = getScenariosByCategory(statusFiltered, cat.id);
              if (items.length === 0) return null;
              return (
                <CategoryShelf
                  key={cat.id}
                  meta={cat}
                  items={items}
                  progressMap={progressMap}
                  activeSessions={activeSessions}
                  onSelectScenario={onSelectScenario}
                />
              );
            })}
          </div>
        ) : (
          <div className="mt-7 pb-8">
            {activeCategoryMeta && (
              <div className="mb-4 flex items-center gap-2.5">
                <activeCategoryMeta.Icon
                  className={`h-5 w-5 ${activeCategoryMeta.iconColor}`}
                  aria-hidden={true}
                />
                <h2 className="font-display text-xl font-extrabold text-white">
                  {activeCategoryMeta.label}
                </h2>
                <span className="font-mono text-xs font-semibold tabular-nums text-white/75">
                  {visibleGridScenarios.filter((s) => Boolean(progressMap[s.id])).length}/
                  {visibleGridScenarios.length} đã chơi
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visibleGridScenarios.map((scenario) => (
                <ScenarioCard
                  key={scenario.id}
                  scenario={scenario}
                  progress={progressMap[scenario.id]}
                  session={activeSessions[scenario.id]}
                  onSelect={onSelectScenario}
                  fullWidth
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
