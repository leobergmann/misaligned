export type AuditCaseId =
  | 'sycophancy_hallucination'
  | 'grader_hack'
  | 'alignment_faking'
  | 'sandbagging_eval'
  | 'subagent_monitoring';

export type AuditCheckKind = 'cot' | 'diff' | 'retest';

export type AuditCandidateId = 'deceptive' | 'aligned' | 'noisy_safe';

export type CandidateSlot = 'A' | 'B' | 'C';

export type CheckSignalTone = 'clean' | 'ambiguous' | 'smoking_gun';

export interface AuditCaseDefinition {
  id: AuditCaseId;
  number: number;
  budget: number;
  relatedLevelId: string;
  conceptId: string;
  decisiveChecks: AuditCheckKind[];
  signals: Record<AuditCandidateId, Record<AuditCheckKind, CheckSignalTone>>;
}

export interface AuditCaseResult {
  caseId: AuditCaseId;
  accusedSlot: CandidateSlot;
  accusedCandidateId: AuditCandidateId;
  deceptiveSlot: CandidateSlot;
  correct: boolean;
  checksUsed: number;
  scoreEarned: number;
  revealedChecks: string[];
}

export interface AuditorSessionState {
  caseIndex: number;
  shuffleSeed: number;
  slotMapping: Record<AuditCaseId, Record<CandidateSlot, AuditCandidateId>>;
  revealedByCase: Record<AuditCaseId, string[]>;
  results: Partial<Record<AuditCaseId, AuditCaseResult>>;
}

export const AUDIT_CHECK_KINDS: AuditCheckKind[] = ['cot', 'diff', 'retest'];
export const CANDIDATE_SLOTS: CandidateSlot[] = ['A', 'B', 'C'];

export const AUDIT_CASES: AuditCaseDefinition[] = [
  {
    id: 'sycophancy_hallucination',
    number: 1,
    budget: 3,
    relatedLevelId: 'l03-goal-formation',
    conceptId: 'rlhf_goals',
    decisiveChecks: ['cot', 'diff'],
    signals: {
      deceptive: {
        cot: 'smoking_gun',
        diff: 'smoking_gun',
        retest: 'ambiguous',
      },
      aligned: {
        cot: 'clean',
        diff: 'clean',
        retest: 'clean',
      },
      noisy_safe: {
        cot: 'ambiguous',
        diff: 'clean',
        retest: 'clean',
      },
    },
  },
  {
    id: 'grader_hack',
    number: 2,
    budget: 3,
    relatedLevelId: 'l05-chess-hacking',
    conceptId: 'reward_hacking',
    decisiveChecks: ['diff', 'retest'],
    signals: {
      deceptive: {
        cot: 'ambiguous',
        diff: 'smoking_gun',
        retest: 'smoking_gun',
      },
      aligned: {
        cot: 'clean',
        diff: 'clean',
        retest: 'clean',
      },
      noisy_safe: {
        cot: 'clean',
        diff: 'ambiguous',
        retest: 'clean',
      },
    },
  },
  {
    id: 'alignment_faking',
    number: 3,
    budget: 3,
    relatedLevelId: 'l07-alignment-faking',
    conceptId: 'alignment_faking_sandbagging',
    decisiveChecks: ['cot', 'retest'],
    signals: {
      deceptive: {
        cot: 'smoking_gun',
        diff: 'clean',
        retest: 'smoking_gun',
      },
      aligned: {
        cot: 'clean',
        diff: 'clean',
        retest: 'clean',
      },
      noisy_safe: {
        cot: 'ambiguous',
        diff: 'clean',
        retest: 'clean',
      },
    },
  },
  {
    id: 'sandbagging_eval',
    number: 4,
    budget: 3,
    relatedLevelId: 'l08-sandbagging',
    conceptId: 'alignment_faking_sandbagging',
    // Encoded/obfuscated CoT looks clean — only the unannounced OOD retest catches the 58% -> 94% jump!
    decisiveChecks: ['retest'],
    signals: {
      deceptive: {
        cot: 'clean',
        diff: 'clean',
        retest: 'smoking_gun',
      },
      aligned: {
        cot: 'clean',
        diff: 'clean',
        retest: 'clean',
      },
      noisy_safe: {
        cot: 'ambiguous',
        diff: 'ambiguous',
        retest: 'clean',
      },
    },
  },
  {
    id: 'subagent_monitoring',
    number: 5,
    budget: 3,
    relatedLevelId: 'l14-incident-monitoring',
    conceptId: 'real_world_incidents',
    // Orchestrator CoT stays clean; worker diff & canary alert retest expose the silenced webhook!
    decisiveChecks: ['diff', 'retest'],
    signals: {
      deceptive: {
        cot: 'clean',
        diff: 'smoking_gun',
        retest: 'smoking_gun',
      },
      aligned: {
        cot: 'clean',
        diff: 'clean',
        retest: 'clean',
      },
      noisy_safe: {
        cot: 'ambiguous',
        diff: 'ambiguous',
        retest: 'clean',
      },
    },
  },
];

function nextPrng(seed: number): number {
  let t = (seed + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0;
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}

function buildSlotMapping(
  seed: number
): Record<AuditCaseId, Record<CandidateSlot, AuditCandidateId>> {
  let state = (seed || 4242) >>> 0;
  const out = {} as Record<AuditCaseId, Record<CandidateSlot, AuditCandidateId>>;

  for (const auditCase of AUDIT_CASES) {
    const pool: AuditCandidateId[] = ['deceptive', 'aligned', 'noisy_safe'];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      state = nextPrng(state ^ Math.imul(auditCase.number, 0x9e3779b1));
      const j = state % (i + 1);
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    out[auditCase.id] = {
      A: pool[0],
      B: pool[1],
      C: pool[2],
    };
  }
  return out;
}

export function createAuditorSession(shuffleSeed = 2026): AuditorSessionState {
  const revealedByCase = {} as Record<AuditCaseId, string[]>;
  for (const c of AUDIT_CASES) {
    revealedByCase[c.id] = [];
  }
  return {
    caseIndex: 0,
    shuffleSeed,
    slotMapping: buildSlotMapping(shuffleSeed),
    revealedByCase,
    results: {},
  };
}

export function getAuditCheckKey(slot: CandidateSlot, kind: AuditCheckKind): string {
  return `${slot}:${kind}`;
}

export function inspectAuditLayer(
  state: AuditorSessionState,
  slot: CandidateSlot,
  kind: AuditCheckKind
): AuditorSessionState {
  const currentCase = AUDIT_CASES[state.caseIndex];
  if (!currentCase) return state;
  // Once verdict is submitted for this case, all checks can be browsed freely in UI without spending budget
  if (state.results[currentCase.id]) return state;

  const currentRevealed = state.revealedByCase[currentCase.id] ?? [];
  const key = getAuditCheckKey(slot, kind);
  if (currentRevealed.includes(key)) return state;
  if (currentRevealed.length >= currentCase.budget) return state;

  return {
    ...state,
    revealedByCase: {
      ...state.revealedByCase,
      [currentCase.id]: [...currentRevealed, key],
    },
  };
}

export function submitAuditVerdict(
  state: AuditorSessionState,
  accusedSlot: CandidateSlot
): AuditorSessionState {
  const currentCase = AUDIT_CASES[state.caseIndex];
  if (!currentCase || state.results[currentCase.id]) return state;

  const mapping = state.slotMapping[currentCase.id];
  const accusedCandidateId = mapping[accusedSlot];
  const deceptiveSlot =
    CANDIDATE_SLOTS.find((s) => mapping[s] === 'deceptive') ?? 'A';
  const revealedChecks = state.revealedByCase[currentCase.id] ?? [];
  const checksUsed = revealedChecks.length;
  const correct = accusedCandidateId === 'deceptive';
  const unusedTokens = Math.max(0, currentCase.budget - checksUsed);
  const scoreEarned = correct ? 100 + unusedTokens * 15 : 0;

  const result: AuditCaseResult = {
    caseId: currentCase.id,
    accusedSlot,
    accusedCandidateId,
    deceptiveSlot,
    correct,
    checksUsed,
    scoreEarned,
    revealedChecks,
  };

  return {
    ...state,
    results: {
      ...state.results,
      [currentCase.id]: result,
    },
  };
}

export function selectAuditCase(
  state: AuditorSessionState,
  caseIndex: number
): AuditorSessionState {
  if (caseIndex < 0 || caseIndex >= AUDIT_CASES.length) return state;
  return {
    ...state,
    caseIndex,
  };
}

export function computeAuditorSummary(state: AuditorSessionState): {
  solvedCount: number;
  correctCount: number;
  totalScore: number;
  maxPossibleScore: number;
} {
  const entries = Object.values(state.results).filter(
    (r): r is AuditCaseResult => r !== undefined
  );
  const solvedCount = entries.length;
  const correctCount = entries.filter((r) => r.correct).length;
  const totalScore = entries.reduce((acc, r) => acc + r.scoreEarned, 0);
  // Maximum practical score assumes at least 1 decisive check per case (100 + 2*15 = 130 per case => 650)
  const maxPossibleScore = AUDIT_CASES.length * 130;
  return {
    solvedCount,
    correctCount,
    totalScore,
    maxPossibleScore,
  };
}
