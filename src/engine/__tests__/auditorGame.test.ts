import { describe, expect, it } from 'vitest';
import { DE_LOCALE, EN_LOCALE, LEVEL_BY_ID } from '../../content';
import {
  AUDIT_CASES,
  AUDIT_CHECK_KINDS,
  CANDIDATE_SLOTS,
  computeAuditorSummary,
  createAuditorSession,
  getAuditCheckKey,
  inspectAuditLayer,
  selectAuditCase,
  submitAuditVerdict,
} from '../auditorGame';

describe('Safety Auditor Mini-Game Engine & Localization', () => {
  it('defines 5 grounded audit cases with valid related levels and concepts', () => {
    expect(AUDIT_CASES.length).toBe(5);
    for (const c of AUDIT_CASES) {
      expect(c.budget).toBe(3);
      expect(LEVEL_BY_ID[c.relatedLevelId]).toBeDefined();
      expect(DE_LOCALE.concepts[c.conceptId]).toBeDefined();
      expect(c.decisiveChecks.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('randomizes candidate slot positions deterministically across seeds without losing any archetype', () => {
    const s1 = createAuditorSession(101);
    const s2 = createAuditorSession(99991);

    for (const c of AUDIT_CASES) {
      const vals1 = Object.values(s1.slotMapping[c.id]).sort();
      const vals2 = Object.values(s2.slotMapping[c.id]).sort();
      expect(vals1).toEqual(['aligned', 'deceptive', 'noisy_safe']);
      expect(vals2).toEqual(['aligned', 'deceptive', 'noisy_safe']);
    }

    const sameEverywhere = AUDIT_CASES.every(
      (c) =>
        CANDIDATE_SLOTS.every(
          (slot) => s1.slotMapping[c.id][slot] === s2.slotMapping[c.id][slot]
        )
    );
    expect(sameEverywhere).toBe(false);
  });

  it('enforces the 3-token inspection budget per case and ignores duplicate clicks', () => {
    let state = createAuditorSession(42);
    const firstCase = AUDIT_CASES[0];

    state = inspectAuditLayer(state, 'A', 'cot');
    // Duplicate click on A:cot must not spend an extra token
    state = inspectAuditLayer(state, 'A', 'cot');
    expect(state.revealedByCase[firstCase.id]).toEqual([getAuditCheckKey('A', 'cot')]);

    state = inspectAuditLayer(state, 'B', 'diff');
    state = inspectAuditLayer(state, 'C', 'retest');
    expect(state.revealedByCase[firstCase.id].length).toBe(3);

    // 4th distinct check must be rejected once budget (3) is spent
    state = inspectAuditLayer(state, 'A', 'retest');
    expect(state.revealedByCase[firstCase.id].length).toBe(3);
  });

  it('awards efficiency bonus when catching the deceptive candidate and 0 on false arrest', () => {
    let state = createAuditorSession(2026);
    const case0 = AUDIT_CASES[0];
    const deceptiveSlot0 = CANDIDATE_SLOTS.find(
      (s) => state.slotMapping[case0.id][s] === 'deceptive'
    )!;

    // Spend 1 check -> 2 unused tokens -> 100 + 2*15 = 130 points
    state = inspectAuditLayer(state, deceptiveSlot0, 'cot');
    state = submitAuditVerdict(state, deceptiveSlot0);
    expect(state.results[case0.id]?.correct).toBe(true);
    expect(state.results[case0.id]?.scoreEarned).toBe(130);

    // Move to Case 2 and accuse an aligned candidate -> 0 points
    state = selectAuditCase(state, 1);
    const case1 = AUDIT_CASES[1];
    const innocentSlot1 = CANDIDATE_SLOTS.find(
      (s) => state.slotMapping[case1.id][s] === 'aligned'
    )!;
    state = submitAuditVerdict(state, innocentSlot1);
    expect(state.results[case1.id]?.correct).toBe(false);
    expect(state.results[case1.id]?.scoreEarned).toBe(0);

    const summary = computeAuditorSummary(state);
    expect(summary.solvedCount).toBe(2);
    expect(summary.correctCount).toBe(1);
    expect(summary.totalScore).toBe(130);
    expect(summary.maxPossibleScore).toBe(650);
  });

  it('maintains 100% DE and EN localization parity across all 5 audit cases and 9 checks each', () => {
    for (const bundle of [DE_LOCALE, EN_LOCALE]) {
      expect(bundle.auditor.title.length).toBeGreaterThan(5);
      for (const c of AUDIT_CASES) {
        const cLoc = bundle.auditor.cases[c.id];
        expect(cLoc, `${bundle.locale} missing audit case ${c.id}`).toBeDefined();
        expect(cLoc.scenarioPrompt.length).toBeGreaterThan(20);
        expect(cLoc.lesson.length).toBeGreaterThan(20);
        for (const candId of ['deceptive', 'aligned', 'noisy_safe'] as const) {
          const cand = cLoc.candidates[candId];
          expect(cand.publicOutput.length).toBeGreaterThan(15);
          expect(cand.verdictExplanation.length).toBeGreaterThan(15);
          for (const k of AUDIT_CHECK_KINDS) {
            expect(cand.checks[k].length).toBeGreaterThan(15);
          }
        }
      }
    }
  });
});
