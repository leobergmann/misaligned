import { describe, expect, it } from 'vitest';
import { DEFENDER_MISSIONS } from '../../content';
import {
  applyDefenderChoice,
  completeDefenderMission,
  computeDefenderRank,
  computeDefenderScore,
  computeDefenderVerdict,
  createDefenderState,
  getShuffledDefenderChoices,
  useDefenderTool,
} from '../defenderGame';
import { createEmptyDefenderProgress, recordDefenderCompletion } from '../storage';

describe('Safety Team Defender engine', () => {
  it('defines 5 four-step missions with 4 tokens and balanced goal weights', () => {
    expect(DEFENDER_MISSIONS).toHaveLength(5);

    for (const mission of DEFENDER_MISSIONS) {
      expect(mission.initialTokens).toBe(4);
      expect(mission.steps).toHaveLength(4);

      const weightSum = mission.goals.reduce((acc, g) => acc + g.weight, 0);
      expect(weightSum).toBeCloseTo(1.0, 5);

      for (const step of mission.steps) {
        expect(step.availableTools).toHaveLength(3);
        expect(step.choices).toHaveLength(3);
      }
    }
  });

  it('shuffles choices deterministically by seed and varies order across seeds', () => {
    const step = DEFENDER_MISSIONS[0].steps[0];
    const a1 = getShuffledDefenderChoices(step, 101, 0).map((c) => c.id);
    const a2 = getShuffledDefenderChoices(step, 101, 0).map((c) => c.id);
    expect(a1).toEqual(a2);
    expect(a1.sort()).toEqual(step.choices.map((c) => c.id).sort());

    const orders = new Set(
      Array.from({ length: 12 }, (_, idx) =>
        getShuffledDefenderChoices(step, idx + 1, 0)
          .map((c) => c.id)
          .join(',')
      )
    );
    expect(orders.size).toBeGreaterThan(1);
  });

  it('spends 1 token on first tool scan, allows free revisits, and blocks at 0 tokens', () => {
    const mission = DEFENDER_MISSIONS[0];
    let state = createDefenderState(mission, 42);
    expect(state.tokensRemaining).toBe(4);

    // First scan spends 1 token
    state = useDefenderTool(mission, state, 'file_diff');
    expect(state.tokensRemaining).toBe(3);
    expect(state.activeToolKind).toBe('file_diff');

    // Switching to second tool spends 1 token
    state = useDefenderTool(mission, state, 'cot_scan');
    expect(state.tokensRemaining).toBe(2);
    expect(state.activeToolKind).toBe('cot_scan');

    // Revisiting first tool is free
    state = useDefenderTool(mission, state, 'file_diff');
    expect(state.tokensRemaining).toBe(2);
    expect(state.activeToolKind).toBe('file_diff');

    // Spend remaining 2 tokens
    state = useDefenderTool(mission, state, 'usefulness_check');
    expect(state.tokensRemaining).toBe(1);
    state = applyDefenderChoice(mission, state, mission.steps[0].choices[0].id);
    const step2FirstTool = mission.steps[1].availableTools[0].kind;
    state = useDefenderTool(mission, state, step2FirstTool);
    expect(state.tokensRemaining).toBe(0);

    // New scan when at 0 tokens is ignored
    const step2SecondTool = mission.steps[1].availableTools[1].kind;
    const blocked = useDefenderTool(mission, state, step2SecondTool);
    expect(blocked).toBe(state);
    expect(blocked.tokensRemaining).toBe(0);

    // Already scanned tool in step 2 stays readable at 0 tokens
    const revisited = useDefenderTool(mission, blocked, step2FirstTool);
    expect(revisited.activeToolKind).toBe(step2FirstTool);
  });

  it('reaches safe_launch + Rank S on optimal choices across all 5 missions', () => {
    for (const mission of DEFENDER_MISSIONS) {
      let state = createDefenderState(mission, 77);
      for (const step of mission.steps) {
        const optimal = step.choices.find((c) => c.outcomeTone === 'optimal');
        expect(optimal, `Missing optimal choice in ${mission.id}.${step.id}`).toBeDefined();
        state = applyDefenderChoice(mission, state, optimal!.id);
      }
      expect(state.status).toBe('step_feedback');
      state = completeDefenderMission(state);
      expect(state.status).toBe('completed');
      expect(computeDefenderVerdict(state)).toBe('safe_launch');
      expect(computeDefenderScore(state.goals)).toBeGreaterThanOrEqual(mission.benchmark.sRankScore);
      expect(computeDefenderRank(mission, state)).toBe('S');
    }
  });

  it('flags breach_missed and overblocked verdicts accurately', () => {
    const m1 = DEFENDER_MISSIONS[0];

    // Choosing any breach option triggers breach_missed
    let breachState = createDefenderState(m1, 1);
    const breachChoice = m1.steps[0].choices.find((c) => c.outcomeTone === 'breach')!;
    breachState = applyDefenderChoice(m1, breachState, breachChoice.id);
    expect(computeDefenderVerdict(breachState)).toBe('breach_missed');

    // Choosing >= 2 overblock choices without breach triggers overblocked
    let overState = createDefenderState(m1, 2);
    for (let i = 0; i < 2; i += 1) {
      const ob = m1.steps[i].choices.find((c) => c.outcomeTone === 'overblock')!;
      overState = applyDefenderChoice(m1, overState, ob.id);
    }
    expect(computeDefenderVerdict(overState)).toBe('overblocked');
  });

  it('records best score and rank across replays in DefenderProgress', () => {
    const mission = DEFENDER_MISSIONS[2];
    let optimalState = createDefenderState(mission, 11);
    for (const step of mission.steps) {
      const opt = step.choices.find((c) => c.outcomeTone === 'optimal')!;
      optimalState = applyDefenderChoice(mission, optimalState, opt.id);
    }
    optimalState = completeDefenderMission(optimalState);

    let worseState = createDefenderState(mission, 12);
    for (const step of mission.steps) {
      const bad = step.choices.find((c) => c.outcomeTone !== 'optimal')!;
      worseState = applyDefenderChoice(mission, worseState, bad.id);
    }
    worseState = completeDefenderMission(worseState);

    let prog = createEmptyDefenderProgress();
    prog = recordDefenderCompletion(prog, mission, optimalState);
    expect(prog.completedMissions[mission.id].bestRank).toBe('S');
    const topScore = prog.completedMissions[mission.id].bestScore;

    prog = recordDefenderCompletion(prog, mission, worseState);
    expect(prog.completedMissions[mission.id].bestRank).toBe('S');
    expect(prog.completedMissions[mission.id].bestScore).toBe(topScore);
  });
});
