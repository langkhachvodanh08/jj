import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENARIOS } from '../data/scenarios';
import {
  buildDecisionRecord,
  calculateEvaluation,
  computeLiveSafetyPercent,
  computeOverallProgress,
  filterScenarios,
  formatPlayerText,
  getNodeById,
  resolveEndingNode,
  sanitizePlayerName,
  shuffleChoices,
  validateScenarioGraph,
} from './engine';
import {
  SCENARIO_CATEGORIES,
  getScenarioCategoryId,
  getScenariosByCategory,
  pickRandomScenario,
} from './categories';
import { getNudgeSequence, NUDGE_TIMING_MS } from './nudge';

test('all 27 scenarios have valid, connected, dead-end-free graphs and globally unique IDs', () => {
  assert.equal(SCENARIOS.length, 27);
  const seenScenarioIds = new Set<string>();
  const seenNodeIds = new Set<string>();
  for (const scenario of SCENARIOS) {
    assert.ok(!seenScenarioIds.has(scenario.id), `Duplicate scenario id: ${scenario.id}`);
    seenScenarioIds.add(scenario.id);
    for (const node of scenario.nodes) {
      assert.ok(!seenNodeIds.has(node.id), `Duplicate node id across scenarios: ${node.id}`);
      seenNodeIds.add(node.id);
    }
    const errors = validateScenarioGraph(scenario);
    assert.deepEqual(
      errors,
      [],
      `Scenario "${scenario.id}" graph validation errors: ${errors.join('; ')}`
    );
  }
});

test('all 27 scenarios are acyclic with all 3 endings reachable and 6-step safe paths', () => {
  for (const scenario of SCENARIOS) {
    const reachableEndings = new Set<string>();
    let maxDepth = 0;

    const walk = (nodeId: string, depth: number, visiting: Set<string>) => {
      assert.ok(!visiting.has(nodeId), `Cycle detected at "${nodeId}" in "${scenario.id}"`);
      const node = getNodeById(scenario, nodeId)!;
      if (node.ending) {
        reachableEndings.add(node.ending.type);
        maxDepth = Math.max(maxDepth, depth);
        return;
      }
      visiting.add(nodeId);
      for (const choice of node.choices ?? []) {
        walk(choice.nextNodeId, depth + 1, visiting);
      }
      visiting.delete(nodeId);
    };

    walk(scenario.startNodeId, 0, new Set());
    assert.ok(reachableEndings.has('safe'), `Missing safe ending in "${scenario.id}"`);
    assert.ok(reachableEndings.has('partial'), `Missing partial ending in "${scenario.id}"`);
    assert.ok(reachableEndings.has('scammed'), `Missing scammed ending in "${scenario.id}"`);
    assert.ok(maxDepth <= 6, `Scenario "${scenario.id}" exceeded 6 steps (max=${maxDepth})`);

    // Walk all-safe path
    let node = getNodeById(scenario, scenario.startNodeId)!;
    const history = [];
    while (!node.ending) {
      const safeChoice = node.choices!.find((c) => c.safetyLevel === 'safe')!;
      history.push(buildDecisionRecord(node, safeChoice));
      node = getNodeById(scenario, safeChoice.nextNodeId)!;
    }
    const result = calculateEvaluation(scenario, history, node);
    assert.equal(history.length, 6, `All-safe path in "${scenario.id}" should have 6 steps`);
    assert.equal(result.endingType, 'safe');
    assert.equal(result.outcomeBand, 'steady');
    assert.ok(result.totalScore >= 90);
  }
});

test('scoring rules are strictly standardized across all 27 scenarios', () => {
  for (const scenario of SCENARIOS) {
    for (const node of scenario.nodes) {
      for (const choice of node.choices ?? []) {
        if (choice.safetyLevel === 'safe') {
          assert.ok(
            choice.scoreDelta > 0,
            `Safe choice "${choice.id}" in "${scenario.id}" must have positive scoreDelta`
          );
        } else if (choice.safetyLevel === 'caution') {
          assert.ok(
            choice.scoreDelta <= 0,
            `Caution choice "${choice.id}" in "${scenario.id}" must have scoreDelta <= 0 (got ${choice.scoreDelta})`
          );
        } else {
          assert.ok(
            choice.scoreDelta < 0,
            `Risky choice "${choice.id}" in "${scenario.id}" must have negative scoreDelta`
          );
        }
      }
    }
  }
});

test('KB1 choice 5B locks outcome to partial even if player chooses 6A', () => {
  const auth = SCENARIOS[0];
  const n1 = getNodeById(auth, 'auth_n1')!;
  const n2 = getNodeById(auth, 'auth_n2_pressure')!;
  const n3 = getNodeById(auth, 'auth_n3_fake_doc')!;
  const n4 = getNodeById(auth, 'auth_n4_link_trap')!;
  const n5 = getNodeById(auth, 'auth_n5_money_trap')!;
  const n6 = getNodeById(auth, 'auth_n6_final_push')!;
  const endSafe = getNodeById(auth, 'auth_end_safe')!;

  const history = [
    buildDecisionRecord(n1, n1.choices!.find((c) => c.id === 'auth_c1_safe')!),
    buildDecisionRecord(n2, n2.choices!.find((c) => c.id === 'auth_c2p_safe')!),
    buildDecisionRecord(n3, n3.choices!.find((c) => c.id === 'auth_c3f_safe')!),
    buildDecisionRecord(n4, n4.choices!.find((c) => c.id === 'auth_c4l_safe')!),
    buildDecisionRecord(n5, n5.choices!.find((c) => c.id === 'auth_c5m_caution')!),
    buildDecisionRecord(n6, n6.choices!.find((c) => c.id === 'auth_c6f_safe')!),
  ];

  const resolved = resolveEndingNode(auth, endSafe, history);
  assert.equal(resolved.id, 'auth_end_partial');
  const evalResult = calculateEvaluation(auth, history, endSafe);
  assert.equal(evalResult.endingType, 'partial');
  assert.ok(evalResult.totalScore <= 88);

  // Verify auth_n2_exploit logic fix #1
  const exploitNode = getNodeById(auth, 'auth_n2_exploit')!;
  assert.ok(exploitNode.messages[0].text.includes('Không cần gửi ảnh CCCD đâu'));
});

test('KB2 splits unpaid and paid branches cleanly in steps 5 and 6', () => {
  const job = SCENARIOS[1];
  const n3 = getNodeById(job, 'job_n3_group_pressure')!;
  assert.ok(n3.messages[0].text.includes('ảnh chụp màn hình nhóm chat'));

  const n4 = getNodeById(job, 'job_n4_deposit')!;
  const c4Safe = n4.choices!.find((c) => c.id === 'job_c4d_safe')!;
  const c4Risky = n4.choices!.find((c) => c.id === 'job_c4d_risky')!;
  assert.equal(c4Safe.nextNodeId, 'job_n5_refuse_push');
  assert.equal(c4Risky.nextNodeId, 'job_n5_paid_trap');

  const n5Refuse = getNodeById(job, 'job_n5_refuse_push')!;
  assert.equal(
    n5Refuse.choices!.find((c) => c.id === 'job_c5r_safe')!.nextNodeId,
    'job_n6_final_unpaid'
  );
  const n5Paid = getNodeById(job, 'job_n5_paid_trap')!;
  assert.ok(n5Paid.messages[0].text.includes('đơn hàng liên hoàn bị treo'));
  assert.equal(
    n5Paid.choices!.find((c) => c.id === 'job_c5p_safe')!.nextNodeId,
    'job_n6_final_paid'
  );

  const n6Paid = getNodeById(job, 'job_n6_final_paid')!;
  assert.equal(
    n6Paid.choices!.find((c) => c.id === 'job_c6p_safe')!.nextNodeId,
    'job_end_partial'
  );
});

test('KB3 splits secret-question excuse branch and routes 2B-C to scammed', () => {
  const rel = SCENARIOS[2];
  const n2r = getNodeById(rel, 'rel_n2_refuse_call')!;
  assert.equal(
    n2r.choices!.find((c) => c.id === 'rel_c2r_safe')!.nextNodeId,
    'rel_n3_excuse_general'
  );
  assert.equal(
    n2r.choices!.find((c) => c.id === 'rel_c2r_secret')!.nextNodeId,
    'rel_n3_excuse_secret'
  );
  const n3Secret = getNodeById(rel, 'rel_n3_excuse_secret')!;
  assert.ok(n3Secret.messages[1].text.includes('nhớ nổi chuyện cũ'));

  const n2w = getNodeById(rel, 'rel_n2_wrong_name')!;
  assert.equal(
    n2w.choices!.find((c) => c.id === 'rel_c2w_risky')!.nextNodeId,
    'rel_end_scammed'
  );
});

test('KB4 splits gift and invest proof branches and routes 2A-C to scammed', () => {
  const rom = SCENARIOS[3];
  const n2g = getNodeById(rom, 'rom_n2_gift')!;
  assert.equal(
    n2g.choices!.find((c) => c.id === 'rom_c2g_safe')!.nextNodeId,
    'rom_n3_proof_gift'
  );
  assert.equal(
    n2g.choices!.find((c) => c.id === 'rom_c2g_risky')!.nextNodeId,
    'rom_end_scammed'
  );

  const n2i = getNodeById(rom, 'rom_n2_investment')!;
  assert.equal(
    n2i.choices!.find((c) => c.id === 'rom_c2i_safe')!.nextNodeId,
    'rom_n3_proof_invest'
  );
});

test('risky path leading to scammed ending classifies properly and captures mistakes', () => {
  const rel = SCENARIOS[2];
  let node = getNodeById(rel, rel.startNodeId)!;
  const history = [];
  while (!node.ending) {
    const pick =
      node.choices!.find((c) => c.safetyLevel === 'risky') ??
      node.choices!.find((c) => c.safetyLevel === 'caution') ??
      node.choices![0];
    history.push(buildDecisionRecord(node, pick));
    node = getNodeById(rel, pick.nextNodeId)!;
  }

  const result = calculateEvaluation(rel, history, node);
  assert.equal(result.endingType, 'scammed');
  assert.equal(result.outcomeBand, 'needs_practice');
  assert.ok(result.totalScore <= 45);
  assert.ok(result.mistakes.length >= 2);
  assert.ok(result.mistakes[0].saferAlternative);
});

test('overall progress and filtering work cleanly', () => {
  const mockProgress = {
    [SCENARIOS[0].id]: {
      scenarioId: SCENARIOS[0].id,
      completedCount: 1,
      bestScore: 92,
      latestScore: 92,
      bestEnding: 'safe' as const,
      latestEnding: 'safe' as const,
      latestHistory: [],
      completedAt: '2026-12-20T00:00:00Z',
    },
    [SCENARIOS[1].id]: {
      scenarioId: SCENARIOS[1].id,
      completedCount: 2,
      bestScore: 68,
      latestScore: 68,
      bestEnding: 'partial' as const,
      latestEnding: 'partial' as const,
      latestHistory: [],
      completedAt: '2026-12-20T01:00:00Z',
    },
  };

  const stats = computeOverallProgress(SCENARIOS, mockProgress);
  assert.equal(stats.completedCount, 2);
  assert.equal(stats.totalScenarios, 27);
  assert.equal(stats.averageScore, 80);
  assert.equal(stats.unlockedRedFlagsCount, 8);

  assert.equal(filterScenarios(SCENARIOS, mockProgress, 'all').length, 27);
  assert.equal(filterScenarios(SCENARIOS, mockProgress, 'completed').length, 2);
  assert.equal(filterScenarios(SCENARIOS, mockProgress, 'pending').length, 25);
});

test('player name sanitization and personalization work cleanly', () => {
  assert.equal(sanitizePlayerName('  Huy   Nguyễn  '), 'Huy Nguyễn');
  assert.equal(sanitizePlayerName('   '), '');
  assert.equal(
    formatPlayerText('Chào {{USER_NAME}}, {{USER_NAME}} khỏe không?', 'Huy', 'An'),
    'Chào Huy, Huy khỏe không?'
  );
  assert.equal(
    formatPlayerText('Chào {{USER_NAME}}!', '', 'An'),
    'Chào An!'
  );
  for (const scenario of SCENARIOS) {
    assert.ok(scenario.defaultPlayerName.trim().length > 0);
  }
});

test('live safety percent increases on safe choices and drops on risky choices', () => {
  assert.equal(computeLiveSafetyPercent([]), 60);
  const auth = SCENARIOS[0];
  const n1 = getNodeById(auth, 'auth_n1')!;
  const safeChoice = buildDecisionRecord(
    n1,
    n1.choices!.find((c) => c.id === 'auth_c1_safe')!
  );
  const riskyChoice = buildDecisionRecord(
    n1,
    n1.choices!.find((c) => c.id === 'auth_c1_risky')!
  );
  assert.ok(computeLiveSafetyPercent([safeChoice]) > 60);
  assert.ok(computeLiveSafetyPercent([riskyChoice]) < 60);
});

test('nudge sequences escalate cleanly and include per-scenario coaching reminders', () => {
  assert.ok(NUDGE_TIMING_MS.first > 0);
  assert.ok(NUDGE_TIMING_MS.second > NUDGE_TIMING_MS.first);
  assert.ok(NUDGE_TIMING_MS.pauseTip > NUDGE_TIMING_MS.second);

  const uniquePauseTexts = new Set<string>();
  for (const scenario of SCENARIOS) {
    const seq1 = getNudgeSequence(scenario.id, 1);
    const seq2 = getNudgeSequence(scenario.id, 2);
    assert.equal(seq1.messages.length, 2);
    assert.ok(seq1.messages[0].trim().length > 0);
    assert.ok(seq1.messages[1].trim().length > 0);
    assert.notEqual(seq1.messages[0], seq2.messages[0]);
    assert.equal(seq1.pauseTitle, 'Chậm lại để suy nghĩ');
    uniquePauseTexts.add(seq1.pauseText);
  }
  assert.equal(uniquePauseTexts.size, 27, 'Each scenario should have its own reminder copy');

  const fallback = getNudgeSequence('unknown-scenario', 1);
  assert.equal(fallback.messages.length, 2);
});

test('category grouping covers all 27 scenarios accurately and random picker prefers unplayed', () => {
  const counts = Object.fromEntries(
    SCENARIO_CATEGORIES.map((c) => [c.id, getScenariosByCategory(SCENARIOS, c.id).length])
  );
  assert.deepEqual(counts, {
    'lua-dao': 8,
    game: 5,
    'bat-coc': 1,
    'du-do': 4,
    'anh-rieng-tu': 5,
    'bat-nat': 3,
    'giup-ban': 1,
  });
  for (const s of SCENARIOS) {
    assert.ok(getScenarioCategoryId(s));
  }

  const allExceptOne = new Set(SCENARIOS.slice(1).map((s) => s.id));
  const picked = pickRandomScenario(SCENARIOS, allExceptOne);
  assert.equal(picked.id, SCENARIOS[0].id);
});

test('shuffleChoices preserves choices without mutation and distributes positions across A/B/C', () => {
  const sampleNode = getNodeById(SCENARIOS[0], 'auth_n1')!;
  const originalIds = sampleNode.choices!.map((c) => c.id);
  const safeId = sampleNode.choices!.find((c) => c.safetyLevel === 'safe')!.id;

  const shuffled = shuffleChoices(sampleNode.choices!, () => 0);
  assert.deepEqual(sampleNode.choices!.map((c) => c.id), originalIds);
  assert.deepEqual([...shuffled.map((c) => c.id)].sort(), [...originalIds].sort());
  assert.notDeepEqual(shuffled.map((c) => c.id), originalIds);

  // Verify distribution across 300 trials using a deterministic LCG
  let seed = 42;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const safePositions = [0, 0, 0];
  for (let i = 0; i < 300; i += 1) {
    const order = shuffleChoices(sampleNode.choices!, rng);
    safePositions[order.findIndex((c) => c.id === safeId)] += 1;
  }
  assert.ok(safePositions[0] > 60, `Expected safe option at A often, got ${safePositions[0]}`);
  assert.ok(safePositions[1] > 60, `Expected safe option at B often, got ${safePositions[1]}`);
  assert.ok(safePositions[2] > 60, `Expected safe option at C often, got ${safePositions[2]}`);
});
