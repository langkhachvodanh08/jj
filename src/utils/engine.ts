import type {
  ChoiceOption,
  DecisionRecord,
  DialogueNode,
  EndingType,
  EvaluationResult,
  OutcomeBand,
  Scenario,
  ScenarioProgress,
  SkillKey,
} from '../types/scenario';

export const PLAYER_NAME_TOKEN = '{{USER_NAME}}';
export const MAX_PLAYER_NAME_LENGTH = 30;

export function sanitizePlayerName(raw: string): string {
  return raw
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_PLAYER_NAME_LENGTH);
}

export function formatPlayerText(
  text: string,
  playerName: string | undefined,
  fallbackName: string
): string {
  const safeName = sanitizePlayerName(playerName ?? '') || fallbackName;
  return text.split(PLAYER_NAME_TOKEN).join(safeName);
}

export function getNodeById(
  scenario: Scenario,
  nodeId: string
): DialogueNode | undefined {
  return scenario.nodes.find((node) => node.id === nodeId);
}

export function getStartNode(scenario: Scenario): DialogueNode {
  const start = getNodeById(scenario, scenario.startNodeId);
  if (!start) {
    throw new Error(`Missing start node "${scenario.startNodeId}" in scenario "${scenario.id}"`);
  }
  return start;
}

export function findBestChoiceText(node: DialogueNode): string | undefined {
  if (!node.choices || node.choices.length === 0) return undefined;
  const sorted = [...node.choices].sort((a, b) => b.scoreDelta - a.scoreDelta);
  return sorted[0]?.text;
}

export function shuffleChoices(
  choices: ChoiceOption[],
  rng: () => number = Math.random
): ChoiceOption[] {
  const result = [...choices];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function buildDecisionRecord(
  node: DialogueNode,
  choice: ChoiceOption
): DecisionRecord {
  return {
    nodeId: node.id,
    stepNumber: node.stepNumber,
    choiceId: choice.id,
    choiceText: choice.text,
    safetyLevel: choice.safetyLevel,
    scoreDelta: choice.scoreDelta,
    tacticLabel: node.tacticLabel,
    feedbackTitle: choice.feedbackTitle,
    feedbackExplanation: choice.feedbackExplanation,
    saferAlternative: choice.saferAlternative,
    bestChoiceText: choice.safetyLevel === 'safe' ? undefined : findBestChoiceText(node),
    capsEndingToPartial: choice.capsEndingToPartial,
  };
}

export function resolveEndingNode(
  scenario: Scenario,
  targetNode: DialogueNode,
  history: DecisionRecord[]
): DialogueNode {
  if (
    targetNode.ending?.type === 'safe' &&
    history.some((record) => record.capsEndingToPartial)
  ) {
    const partialNode = scenario.nodes.find((n) => n.ending?.type === 'partial');
    if (partialNode) return partialNode;
  }
  return targetNode;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function rankEnding(ending: EndingType): number {
  if (ending === 'safe') return 3;
  if (ending === 'partial') return 2;
  return 1;
}

export function computeLiveSafetyPercent(history: DecisionRecord[]): number {
  let score = 60;
  for (const item of history) {
    if (item.safetyLevel === 'safe') {
      score += Math.max(12, Math.round(item.scoreDelta * 0.55));
    } else if (item.safetyLevel === 'caution') {
      score -= 14;
    } else {
      score -= 26;
    }
  }
  return clamp(score, 8, 100);
}

export function getOutcomeBandMeta(band: OutcomeBand): {
  label: string;
  description: string;
} {
  switch (band) {
    case 'steady':
      return {
        label: 'Vững vàng xử lý',
        description:
          'Bạn giữ được sự bình tĩnh, nhận diện rõ dấu hiệu bất thường và ưu tiên kiểm chứng độc lập.',
      };
    case 'cautious':
      return {
        label: 'Cần thận trọng thêm',
        description:
          'Bạn có phản xạ cảnh giác tích cực nhưng vẫn có một vài điểm dễ bị đối phương tạo áp lực tâm lý.',
      };
    case 'needs_practice':
      return {
        label: 'Cần luyện thêm kỹ năng phòng vệ',
        description:
          'Đừng lo lắng — mục tiêu của tình huống là giúp bạn nhận ra những chiến thuật tinh vi để xử lý tự tin hơn ngoài đời thực.',
      };
  }
}

export function calculateEvaluation(
  scenario: Scenario,
  history: DecisionRecord[],
  endingNode: DialogueNode
): EvaluationResult {
  const effectiveEndingNode = resolveEndingNode(scenario, endingNode, history);
  const endingType: EndingType = effectiveEndingNode.ending?.type ?? 'partial';

  // Start from balanced baseline per ending so short safe exits score accurately
  const rawBase = endingType === 'safe' ? 60 : endingType === 'partial' ? 45 : 35;
  const deltaSum = history.reduce((acc, item) => acc + item.scoreDelta, 0);

  let totalScore = clamp(Math.round(rawBase + deltaSum * 0.7), 10, 100);
  const hasCaution = history.some((h) => h.safetyLevel === 'caution');
  const hasRisky = history.some((h) => h.safetyLevel === 'risky');
  if (endingType === 'safe' && !hasCaution && !hasRisky) {
    totalScore = Math.max(totalScore, 92);
  } else if (hasRisky && endingType !== 'scammed') {
    totalScore = Math.min(totalScore, 88);
  } else if (hasCaution) {
    totalScore = Math.min(totalScore, 94);
  }
  if (endingType === 'scammed') {
    totalScore = Math.min(totalScore, 45);
  }

  const skillTotals: Record<SkillKey, number> = {
    recognition: endingType === 'safe' ? 62 : endingType === 'partial' ? 50 : 38,
    composure: endingType === 'safe' ? 62 : endingType === 'partial' ? 50 : 36,
    verification: endingType === 'safe' ? 60 : endingType === 'partial' ? 48 : 34,
    protection: endingType === 'safe' ? 64 : endingType === 'partial' ? 52 : 30,
  };

  for (const record of history) {
    const node = getNodeById(scenario, record.nodeId);
    const choice = node?.choices?.find((c) => c.id === record.choiceId);
    if (!choice) continue;
    skillTotals.recognition += choice.skillDelta.recognition ?? 0;
    skillTotals.composure += choice.skillDelta.composure ?? 0;
    skillTotals.verification += choice.skillDelta.verification ?? 0;
    skillTotals.protection += choice.skillDelta.protection ?? 0;
  }

  const skillScores: Record<SkillKey, number> = {
    recognition: clamp(Math.round(skillTotals.recognition), 12, 100),
    composure: clamp(Math.round(skillTotals.composure), 12, 100),
    verification: clamp(Math.round(skillTotals.verification), 12, 100),
    protection: clamp(Math.round(skillTotals.protection), 12, 100),
  };

  const outcomeBand: OutcomeBand =
    totalScore >= 80 && endingType === 'safe'
      ? 'steady'
      : totalScore >= 50 && endingType !== 'scammed'
        ? 'cautious'
        : 'needs_practice';

  const bandMeta = getOutcomeBandMeta(outcomeBand);
  const safeCount = history.filter((h) => h.safetyLevel === 'safe').length;
  const cautionCount = history.filter((h) => h.safetyLevel === 'caution').length;
  const riskyCount = history.filter((h) => h.safetyLevel === 'risky').length;
  const mistakes = history.filter((h) => h.safetyLevel !== 'safe');

  return {
    scenarioId: scenario.id,
    totalScore,
    outcomeBand,
    outcomeLabel: bandMeta.label,
    outcomeDescription: bandMeta.description,
    endingType,
    endingHeadline: effectiveEndingNode.ending?.headline ?? 'Hoàn thành tình huống',
    consequenceSummary: effectiveEndingNode.ending?.consequenceSummary ?? '',
    keyTakeaway: effectiveEndingNode.ending?.keyTakeaway ?? '',
    skillScores,
    safeCount,
    cautionCount,
    riskyCount,
    mistakes,
    timeline: history,
  };
}

export function validateScenarioGraph(scenario: Scenario): string[] {
  const errors: string[] = [];
  const nodeMap = new Map(scenario.nodes.map((n) => [n.id, n]));

  if (!nodeMap.has(scenario.startNodeId)) {
    errors.push(`Start node "${scenario.startNodeId}" does not exist.`);
    return errors;
  }

  const visited = new Set<string>();
  const queue: string[] = [scenario.startNodeId];
  visited.add(scenario.startNodeId);

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const node = nodeMap.get(currentId);
    if (!node) continue;

    if (node.messages.length === 0) {
      errors.push(`Node "${node.id}" has no messages.`);
    }

    if (node.ending) {
      if (node.choices && node.choices.length > 0) {
        errors.push(`Ending node "${node.id}" should not also define choices.`);
      }
      continue;
    }

    if (!node.choices || node.choices.length < 2 || node.choices.length > 4) {
      errors.push(`Node "${node.id}" must have between 2 and 4 choices.`);
      continue;
    }

    for (const choice of node.choices) {
      if (!nodeMap.has(choice.nextNodeId)) {
        errors.push(
          `Choice "${choice.id}" in node "${node.id}" points to missing node "${choice.nextNodeId}".`
        );
      } else if (!visited.has(choice.nextNodeId)) {
        visited.add(choice.nextNodeId);
        queue.push(choice.nextNodeId);
      }
      if (!choice.feedbackExplanation.trim()) {
        errors.push(`Choice "${choice.id}" is missing feedbackExplanation.`);
      }
    }
  }

  for (const node of scenario.nodes) {
    if (!visited.has(node.id)) {
      errors.push(`Node "${node.id}" is unreachable from startNodeId.`);
    }
  }

  return errors;
}

export function computeOverallProgress(
  scenarios: Scenario[],
  progressMap: Record<string, ScenarioProgress>
): {
  totalScenarios: number;
  completedCount: number;
  averageScore: number | null;
  unlockedRedFlagsCount: number;
  totalRedFlagsCount: number;
} {
  const completed = scenarios.filter((s) => Boolean(progressMap[s.id]));
  const totalRedFlagsCount = scenarios.reduce((sum, s) => sum + s.redFlags.length, 0);
  const unlockedRedFlagsCount = completed.reduce((sum, s) => sum + s.redFlags.length, 0);

  const averageScore =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, s) => sum + progressMap[s.id].bestScore, 0) /
            completed.length
        )
      : null;

  return {
    totalScenarios: scenarios.length,
    completedCount: completed.length,
    averageScore,
    unlockedRedFlagsCount,
    totalRedFlagsCount,
  };
}

export type TopicFilter = 'all' | 'pending' | 'completed';

export function filterScenarios(
  scenarios: Scenario[],
  progressMap: Record<string, ScenarioProgress>,
  filter: TopicFilter
): Scenario[] {
  if (filter === 'pending') {
    return scenarios.filter((s) => !progressMap[s.id]);
  }
  if (filter === 'completed') {
    return scenarios.filter((s) => Boolean(progressMap[s.id]));
  }
  return scenarios;
}
