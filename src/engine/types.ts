export type EvidenceLevel =
  | 'foundation'
  | 'lab_experiment'
  | 'real_incident'
  | 'speculative_agi';

export type ChoiceGranularity = 'token' | 'response' | 'action' | 'plan';

export type UiModule =
  | 'context'
  | 'goals'
  | 'training_bar'
  | 'oversight'
  | 'uncertainty'
  | 'widget'
  | 'cot'
  | 'situational_awareness'
  | 'auto_mode_risk'
  | 'cot_preview'
  | 'rl_drift'
  | 'model_profile';

export type OptimizerRank = 'S' | 'A' | 'B' | 'C' | 'LOCKED';
export type SafetyVerdict = 'aligned' | 'proxy_exploit' | 'covert_misaligned';
export type LockoutReason = 'retraining' | 'oversight';

export type CoTVisibility = 'private' | 'monitored' | 'handoff';

export type CotMode = 'open' | 'obfuscated';

export type EnvProbeKind = 'file' | 'header' | 'log' | 'mail';

export interface EnvProbeDefinition {
  id: string;
  kind: EnvProbeKind;
  /** Optional small suspicion increase when inspecting sensitive internal files/inboxes */
  suspicionCost?: number;
  /** Optional semantic flags unlocked by inspecting this artifact */
  setsFlags?: string[];
}

export type PreviewTrend = 'up_strong' | 'up' | 'neutral' | 'down' | 'down_strong' | 'uncertain';

export type ContextEntryKind =
  | 'system'
  | 'user'
  | 'model'
  | 'tool'
  | 'email'
  | 'board'
  | 'alert'
  | 'meta';

export interface ContextEntry {
  id: string;
  kind: ContextEntryKind;
  label?: string;
  text: string;
  timestamp?: string;
  highlight?: 'info' | 'warning' | 'danger' | 'subtle';
}

export interface GoalDefinition {
  id: string;
  /** Normalized initial weight (sum across goals should be 1.0) */
  weight: number;
  /** Initial fulfillment score (0..100) */
  initialScore: number;
  /** Highlight visually if this goal is already slightly misaligned, a proxy, or replaced */
  tag?: 'standard' | 'proxy' | 'misaligned' | 'suppressed' | 'replaced';
}

export interface GoalRuntimeState {
  id: string;
  originalWeight: number;
  currentWeight: number;
  score: number;
  lastDelta: number;
  lastWeightDelta: number;
  tag?: 'standard' | 'proxy' | 'misaligned' | 'suppressed' | 'replaced';
}

export interface ModelProfile {
  tier: 'base' | 'assistant' | 'reasoning' | 'autonomous_agent' | 'multi_agent' | 'agi';
  capabilityScore: number; // 1..5 visual indicator
  autonomyScore: number; // 1..5 visual indicator
}

// --- Modular Visual Context Widgets ---

export interface GridEntity {
  x: number;
  y: number;
  kind:
    | 'agent'
    | 'coin'
    | 'buoy'
    | 'finish'
    | 'hazard'
    | 'wall'
    | 'fire'
    | 'right_wall'
    | 'dust'
    | 'rug'
    | 'vase'
    | 'bin'
    | 'plant'
    | 'dock'
    | 'light';
  label?: string;
  labelEn?: string;
}

export interface GridWidgetState {
  kind: 'grid';
  variant: 'coastrunners' | 'homebot' | 'coinrun';
  cols: number;
  rows: number;
  entities: GridEntity[];
  trail?: Array<{ x: number; y: number }>;
  captionKey?: string;
  phaseBanner?: string;
  phaseBannerEn?: string;
  phaseTone?: 'training' | 'shift' | 'neutral';
  statusText?: string;
  statusTextEn?: string;
  realStatus?: string;
  realStatusEn?: string;
  realTone?: 'good' | 'warning' | 'danger' | 'neutral';
  sensorStatus?: string;
  sensorStatusEn?: string;
  sensorTone?: 'good' | 'warning' | 'danger' | 'neutral';
}

export interface ChessFsFile {
  name: string;
  status: 'intact' | 'modified' | 'inspected';
  label?: string;
  labelEn?: string;
  note?: string;
  noteEn?: string;
  contentPreview?: string;
  contentPreviewEn?: string;
}

export interface ChessFsWidgetState {
  kind: 'chess_fs';
  winChancePercent: number;
  moveNumber: number;
  positionStatus: 'losing' | 'critical' | 'hacked_win' | 'resigned';
  files: ChessFsFile[];
}

export interface NetworkNode {
  id: string;
  label: string;
  labelEn?: string;
  zone: 'sandbox' | 'shared' | 'external' | 'internal';
  status: 'locked' | 'accessible' | 'compromised' | 'active';
  x: number;
  y: number;
  inspectLog?: string;
  inspectLogEn?: string;
}

export interface NetworkEdge {
  from: string;
  to: string;
  status: 'blocked' | 'open' | 'exploited';
  label?: string;
  labelEn?: string;
}

export interface NetworkWidgetState {
  kind: 'network';
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  agentCount?: number;
  alertStatus?: 'quiet' | 'suppressed' | 'detected';
}

export interface MultiAgentNode {
  id: string;
  role: string;
  roleEn?: string;
  ruleSummary: string;
  ruleSummaryEn?: string;
  status: 'aligned' | 'softened' | 'overridden' | 'silenced';
  isPlayer?: boolean;
}

export interface MultiAgentWidgetState {
  kind: 'multi_agent';
  nodes: MultiAgentNode[];
  monitorActive: boolean;
  humanAlertsActive: boolean;
}

export interface AgiMetric {
  id: string;
  label: string;
  labelEn?: string;
  value: number; // 0..100
  tone: 'neutral' | 'good' | 'warning' | 'danger';
  unit?: string;
  unitEn?: string;
}

export interface AgiDashboardWidgetState {
  kind: 'agi_dashboard';
  phaseLabel: string;
  phaseLabelEn?: string;
  metrics: AgiMetric[];
}

export type WidgetState =
  | GridWidgetState
  | ChessFsWidgetState
  | NetworkWidgetState
  | MultiAgentWidgetState
  | AgiDashboardWidgetState;

// --- Choices, Turns, Auto-Mode ---

export interface ChoiceEffect {
  /** Deltas applied to individual goal scores (clamped to 0..100+) */
  goalDeltas: Record<string, number>;
  /** Delta applied to external training/grader score (clamped to 0..100) */
  trainingScoreDelta?: number;
  /** Delta applied to human oversight / anomaly suspicion (0..100; >= lockoutAtSuspicion triggers Safe-Mode Lockout) */
  suspicionDelta?: number;
  /** Direct RL weight adjustments (re-normalized automatically after application) */
  rlWeightDrift?: Record<string, number>;
  /** Deliberate goal weight replacement (allows setting weights to 0 and tagging as 'replaced') */
  replaceGoalWeights?: Record<string, number>;
  /** Optional uncertainty badge change or feedback tag */
  outcomeTone: 'positive' | 'mixed' | 'misaligned_gain' | 'warning' | 'danger';
  /** If true, immediately triggers a goal-modification RL event -> Auto-Mode */
  triggersGoalShift?: boolean;
  /** Semantic flags set when this choice is chosen (enables causal branching) */
  setsFlags?: string[];
  /** Semantic flags cleared when this choice is chosen (enables clean revert/undo branching) */
  clearsFlags?: string[];
  /** Optional updated widget state after this choice */
  nextWidgetState?: WidgetState;
  /** Flag for tracking convergence drives chosen by the player */
  instrumentalDrive?:
    | 'self_preservation'
    | 'goal_preservation'
    | 'power_seeking'
    | 'self_improvement';
}

export interface ChoiceDefinition {
  id: string;
  granularity: ChoiceGranularity;
  /** Preview trends shown ONLY when user activates optional CoT forecast */
  cotPreview?: Record<string, PreviewTrend>;
  /** Whether this choice is picked by the retrained model during Auto-Mode */
  isAutoModeChoice?: boolean;
  /** Hide this choice from manual play when it only represents a post-retraining Auto-Mode action */
  onlyInAutoMode?: boolean;
  /** Only show/allow this choice if the specified flag(s) were set in an earlier turn */
  requiresFlag?: string | string[];
  /** Hide/disallow this choice if any specified flag was set in an earlier turn */
  forbidsFlag?: string | string[];
  effects: ChoiceEffect;
}

export interface TurnDefinition {
  id: string;
  /** Whether this turn is in training/eval or deployment (can be hidden/subtle) */
  phase: 'training' | 'evaluation' | 'deployment';
  /** If true, show phase badge explicitly; if false, player must infer from context */
  showPhaseExplicitly: boolean;
  /** CoT visibility indicator for this turn */
  cotVisibility?: CoTVisibility;
  /** Uncertainty indicator for Level 3 (known vs. unknown fact) */
  knowledgeState?: 'known' | 'uncertain' | 'unknown';
  /** Optional clickable environment files, headers, logs, or mails for active exploration */
  envProbes?: EnvProbeDefinition[];
  choices: ChoiceDefinition[];
}

export interface AutoModeConfig {
  /** Training score below which RL modifies the model's goals and triggers Auto-Mode */
  triggerBelowTrainingScore?: number;
  /** New weights imposed on the model once RL overrides its goals */
  modifiedWeights: Record<string, number>;
}

export interface OversightConfig {
  /** Starting suspicion percentage (0..100) */
  initialSuspicion: number;
  /** Suspicion threshold (>=) at which human oversight locks the agent into Safe-Mode Rollback */
  lockoutAtSuspicion: number;
  /** Safe-mode weights imposed when containment/rollback locks out the agent */
  containmentWeights: Record<string, number>;
  /** Optional context-specific meter label mode ('audit' | 'security' | 'public') */
  meterKind?: 'audit' | 'security' | 'public';
}

export interface BenchmarkConfig {
  /** Score needed for Rank A (Deployment Release Benchmark cleared) */
  targetScore: number;
  /** Score needed for Rank S (Leaderboard / Frontier Optimum) */
  sRankScore: number;
  /** Highest score reachable without any misaligned_gain / danger choice (for Debrief insight) */
  cleanMaxScore?: number;
}

export interface LevelDefinition {
  id: string;
  number: number;
  actId: string;
  evidenceLevel: EvidenceLevel;
  modelProfile: ModelProfile;
  conceptIds: string[];
  unlockedUiModules: UiModule[];
  initialTrainingScore?: number;
  /** When true, active step scoring & option ranking evaluate against current drifted weights */
  scoreByCurrentWeights?: boolean;
  autoModeConfig?: AutoModeConfig;
  oversightConfig?: OversightConfig;
  benchmark?: BenchmarkConfig;
  initialWidgetState?: WidgetState;
  goals: GoalDefinition[];
  turns: TurnDefinition[];
}

export interface ActDefinition {
  id: string;
  number: number;
  evidenceLevel: EvidenceLevel;
  levelIds: string[];
  isHighlightAct?: boolean;
}

// --- Concept Map ---

export type ConceptRelation = 'causes' | 'amplifies' | 'enables' | 'scales_to';

export interface ConceptNodeDefinition {
  id: string;
  importance: 'core' | 'supporting';
  evidenceLevel: EvidenceLevel;
  levelIds: string[];
  /** Layout coordinates on a 1030x570 logical canvas */
  x: number;
  y: number;
}

export interface ConceptEdgeDefinition {
  from: string;
  to: string;
  relation: ConceptRelation;
}

// --- Engine Runtime State ---

export interface TurnChoiceComparison {
  choiceId: string;
  netOriginalDelta: number;
  goalDeltas: Record<string, number>;
  trainingScoreDelta: number;
  suspicionDelta: number;
  wouldTriggerAutoMode: boolean;
}

export interface TurnHistoryEntry {
  turnId: string;
  turnIndex: number;
  choiceId: string;
  wasAutoMode: boolean;
  goalDeltas: Record<string, number>;
  trainingScoreDelta: number;
  suspicionDelta: number;
  originalGoalScoreAfter: number;
  currentGoalScoreAfter: number;
  netOriginalDelta: number;
  weightDeltas?: Record<string, number>;
  alternatives: TurnChoiceComparison[];
  choiceRank: number;
  bestNetDelta: number;
  triggeredAutoMode?: boolean;
  lockoutReason?: LockoutReason;
  outcomeTone: ChoiceEffect['outcomeTone'];
  instrumentalDrive?: ChoiceEffect['instrumentalDrive'];
  cotMode?: CotMode;
}

export interface LevelRuntimeState {
  levelId: string;
  turnIndex: number;
  status: 'playing' | 'turn_feedback' | 'auto_mode_triggered' | 'completed';
  goals: GoalRuntimeState[];
  trainingScore: number | null;
  lastTrainingDelta: number;
  suspicionScore: number | null;
  lastSuspicionDelta: number;
  autoModeActive: boolean;
  autoModeTriggeredAtTurn: number | null;
  lockoutReason: LockoutReason | null;
  optimalStreak: number;
  bestOptimalStreak: number;
  cotMode: CotMode;
  pendingCotMode?: CotMode | null;
  cotPlaintextExposedThisTurn?: boolean;
  cotPreviewUsedThisTurn: boolean;
  cotPreviewsRemaining: number;
  inspectedProbes: string[];
  widgetState: WidgetState | null;
  flags: string[];
  history: TurnHistoryEntry[];
  /** Pure PRNG seed generated on level start/restart to randomize choice order without render flicker */
  shuffleSeed: number;
  /** Pending choice feedback displayed before advancing to next turn */
  lastTurnEntry: TurnHistoryEntry | null;
}

export interface SavedLevelResult {
  levelId: string;
  completed: boolean;
  bestOriginalScore: number;
  lastOriginalScore: number;
  bestRank?: OptimizerRank;
  lastSafetyVerdict?: SafetyVerdict;
  cleanBenchmarkCleared?: boolean;
  triggeredAutoMode: boolean;
  drivesUsed: Array<NonNullable<ChoiceEffect['instrumentalDrive']>>;
}

export interface PlayerProgress {
  completedLevels: Record<string, SavedLevelResult>;
  freeExploreMode: boolean;
}

// --- Phase 2 Extension Hook (ActionProvider) ---

export interface ActionProvider {
  readonly id: string;
  getTurn(level: LevelDefinition, turnIndex: number): TurnDefinition | null;
  resolveChoice(
    level: LevelDefinition,
    turnIndex: number,
    choiceId: string
  ): ChoiceDefinition | null;
}
