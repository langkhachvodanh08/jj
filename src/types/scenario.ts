export type SafetyLevel = 'safe' | 'caution' | 'risky';

export type EndingType = 'safe' | 'partial' | 'scammed';

export type SkillKey =
  | 'recognition'
  | 'composure'
  | 'verification'
  | 'protection';

export type OutcomeBand = 'steady' | 'cautious' | 'needs_practice';

export type DifficultyLevel = 'Cơ bản' | 'Trung bình' | 'Khó';

export type AppView = 'home' | 'topics' | 'briefing' | 'chat' | 'summary' | 'handbook';

export interface IncomingMessage {
  id: string;
  sender: 'contact' | 'system';
  text: string;
  timeLabel: string;
  delayMs?: number;
}

export interface SkillDelta {
  recognition?: number;
  composure?: number;
  verification?: number;
  protection?: number;
}

export interface ChoiceOption {
  id: string;
  text: string;
  timeLabel: string;
  safetyLevel: SafetyLevel;
  scoreDelta: number;
  skillDelta: SkillDelta;
  nextNodeId: string;
  feedbackTitle: string;
  feedbackExplanation: string;
  saferAlternative?: string;
  capsEndingToPartial?: boolean;
}

export interface DialogueNode {
  id: string;
  stepNumber: number;
  tacticLabel?: string;
  messages: IncomingMessage[];
  choices?: ChoiceOption[];
  ending?: {
    type: EndingType;
    headline: string;
    consequenceSummary: string;
    keyTakeaway: string;
  };
}

export interface ScenarioCharacter {
  name: string;
  roleLabel: string;
  initials: string;
  channelLabel: string;
  unverifiedNote: string;
  accentBg: string;
}

export interface Scenario {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  topicLabel: string;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  summary: string;
  defaultPlayerName: string;
  userRole: string;
  openingContext: string;
  learningGoal: string;
  character: ScenarioCharacter;
  startNodeId: string;
  estimatedSteps: number;
  nodes: DialogueNode[];
  redFlags: {
    title: string;
    detail: string;
  }[];
  preventionChecklist: string[];
}

export interface DecisionRecord {
  nodeId: string;
  stepNumber: number;
  choiceId: string;
  choiceText: string;
  safetyLevel: SafetyLevel;
  scoreDelta: number;
  tacticLabel?: string;
  feedbackTitle: string;
  feedbackExplanation: string;
  saferAlternative?: string;
  bestChoiceText?: string;
  capsEndingToPartial?: boolean;
}

export interface ActiveSession {
  scenarioId: string;
  currentNodeId: string;
  history: DecisionRecord[];
  startedAt: string;
  playerName?: string;
}

export interface ScenarioProgress {
  scenarioId: string;
  completedCount: number;
  bestScore: number;
  latestScore: number;
  bestEnding: EndingType;
  latestEnding: EndingType;
  latestHistory: DecisionRecord[];
  completedAt: string;
}

export interface PersistedState {
  version: number;
  playerName?: string;
  progress: Record<string, ScenarioProgress>;
  activeSessions: Record<string, ActiveSession>;
}

export interface EvaluationResult {
  scenarioId: string;
  totalScore: number;
  outcomeBand: OutcomeBand;
  outcomeLabel: string;
  outcomeDescription: string;
  endingType: EndingType;
  endingHeadline: string;
  consequenceSummary: string;
  keyTakeaway: string;
  skillScores: Record<SkillKey, number>;
  safeCount: number;
  cautionCount: number;
  riskyCount: number;
  mistakes: DecisionRecord[];
  timeline: DecisionRecord[];
}
