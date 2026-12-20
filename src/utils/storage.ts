import type {
  ActiveSession,
  EvaluationResult,
  PersistedState,
  ScenarioProgress,
} from '../types/scenario';
import { rankEnding } from './engine';

const STORAGE_KEY = 'cung_dong_hanh_state_v1';

export function createEmptyState(): PersistedState {
  return {
    version: 1,
    progress: {},
    activeSessions: {},
  };
}

export function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (!parsed || typeof parsed !== 'object') return createEmptyState();
    return {
      version: 1,
      playerName:
        typeof parsed.playerName === 'string' ? parsed.playerName : undefined,
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
      activeSessions:
        parsed.activeSessions && typeof parsed.activeSessions === 'object'
          ? parsed.activeSessions
          : {},
    };
  } catch {
    return createEmptyState();
  }
}

export function savePersistedState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be restricted in private browsing contexts
  }
}

export function clearPersistedState(): PersistedState {
  const empty = createEmptyState();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return empty;
}

export function savePlayerName(
  state: PersistedState,
  playerName: string
): PersistedState {
  const next: PersistedState = {
    ...state,
    playerName,
  };
  savePersistedState(next);
  return next;
}

export function recordActiveSession(
  state: PersistedState,
  session: ActiveSession
): PersistedState {
  const next: PersistedState = {
    ...state,
    playerName: session.playerName ?? state.playerName,
    activeSessions: {
      ...state.activeSessions,
      [session.scenarioId]: session,
    },
  };
  savePersistedState(next);
  return next;
}

export function removeActiveSession(
  state: PersistedState,
  scenarioId: string
): PersistedState {
  const nextSessions = { ...state.activeSessions };
  delete nextSessions[scenarioId];
  const next: PersistedState = {
    ...state,
    activeSessions: nextSessions,
  };
  savePersistedState(next);
  return next;
}

export function recordScenarioCompletion(
  state: PersistedState,
  evaluation: EvaluationResult
): PersistedState {
  const existing = state.progress[evaluation.scenarioId];
  const bestScore = existing
    ? Math.max(existing.bestScore, evaluation.totalScore)
    : evaluation.totalScore;
  const bestEnding =
    existing && rankEnding(existing.bestEnding) >= rankEnding(evaluation.endingType)
      ? existing.bestEnding
      : evaluation.endingType;

  const updatedProgress: ScenarioProgress = {
    scenarioId: evaluation.scenarioId,
    completedCount: (existing?.completedCount ?? 0) + 1,
    bestScore,
    latestScore: evaluation.totalScore,
    bestEnding,
    latestEnding: evaluation.endingType,
    latestHistory: evaluation.timeline,
    completedAt: new Date().toISOString(),
  };

  const nextSessions = { ...state.activeSessions };
  delete nextSessions[evaluation.scenarioId];

  const next: PersistedState = {
    ...state,
    progress: {
      ...state.progress,
      [evaluation.scenarioId]: updatedProgress,
    },
    activeSessions: nextSessions,
  };
  savePersistedState(next);
  return next;
}
