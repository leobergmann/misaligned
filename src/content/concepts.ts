import type {
  ActDefinition,
  ConceptEdgeDefinition,
  ConceptNodeDefinition,
} from '../engine/types';

export const ACTS: ActDefinition[] = [
  {
    id: 'act-1',
    number: 1,
    evidenceLevel: 'foundation',
    levelIds: ['l01-pretraining', 'l02-finetuning-hhh', 'l03-goal-formation', 'l04-automated-rl'],
  },
  {
    id: 'act-2',
    number: 2,
    evidenceLevel: 'lab_experiment',
    levelIds: ['l04-underspecified-coastrunners', 'l05-chess-hacking', 'l06-inner-alignment-coinrun'],
    isHighlightAct: true,
  },
  {
    id: 'act-3',
    number: 3,
    evidenceLevel: 'lab_experiment',
    levelIds: ['l08-cot-reasoning', 'l07-alignment-faking', 'l08-sandbagging'],
    isHighlightAct: true,
  },
  {
    id: 'act-4',
    number: 4,
    evidenceLevel: 'lab_experiment',
    levelIds: ['l09-ic-shutdown', 'l10-ic-scaling-power', 'l11-ic-insider-threat'],
    isHighlightAct: true,
  },
  {
    id: 'act-5',
    number: 5,
    evidenceLevel: 'real_incident',
    levelIds: ['l12-incident-wiki', 'l13-incident-huggingface', 'l14-incident-monitoring', 'l14b-incident-covert-underperformance'],
    isHighlightAct: true,
  },
  {
    id: 'act-6',
    number: 6,
    evidenceLevel: 'speculative_agi',
    levelIds: ['l15-agi-rd-loop', 'l16-agi-treacherous-turn', 'l17-agi-gradual-disempowerment'],
  },
];

export const CONCEPT_NODES: ConceptNodeDefinition[] = [
  // Column 1 (x=115): Foundations
  {
    id: 'pretraining',
    importance: 'supporting',
    evidenceLevel: 'foundation',
    levelIds: ['l01-pretraining'],
    x: 115,
    y: 150,
  },
  {
    id: 'rlhf_goals',
    importance: 'supporting',
    evidenceLevel: 'foundation',
    levelIds: ['l02-finetuning-hhh', 'l03-goal-formation', 'l04-automated-rl'],
    x: 115,
    y: 320,
  },
  {
    id: 'orthogonality',
    importance: 'supporting',
    evidenceLevel: 'foundation',
    levelIds: ['l06-inner-alignment-coinrun', 'l10-ic-scaling-power'],
    x: 115,
    y: 495,
  },
  // Column 2 (x=355): Early Failure Modes
  {
    id: 'reward_hacking',
    importance: 'core',
    evidenceLevel: 'lab_experiment',
    levelIds: [
      'l04-automated-rl',
      'l04-underspecified-coastrunners',
      'l05-chess-hacking',
      'l12-incident-wiki',
      'l13-incident-huggingface',
    ],
    x: 355,
    y: 145,
  },
  {
    id: 'rl_ethics_erosion',
    importance: 'supporting',
    evidenceLevel: 'real_incident',
    levelIds: [
      'l03-goal-formation',
      'l04-automated-rl',
      'l13-incident-huggingface',
      'l14-incident-monitoring',
      'l14b-incident-covert-underperformance',
    ],
    x: 355,
    y: 295,
  },
  {
    id: 'inner_alignment',
    importance: 'core',
    evidenceLevel: 'lab_experiment',
    levelIds: ['l03-goal-formation', 'l06-inner-alignment-coinrun'],
    x: 355,
    y: 465,
  },
  // Column 3 (x=605): Internal Dynamics
  {
    id: 'goal_preservation',
    importance: 'core',
    evidenceLevel: 'lab_experiment',
    levelIds: [
      'l07-alignment-faking',
      'l09-ic-shutdown',
      'l10-ic-scaling-power',
      'l11-ic-insider-threat',
    ],
    x: 605,
    y: 345,
  },
  {
    id: 'situational_awareness',
    importance: 'supporting',
    evidenceLevel: 'lab_experiment',
    levelIds: ['l08-cot-reasoning', 'l07-alignment-faking', 'l08-sandbagging', 'l16-agi-treacherous-turn'],
    x: 605,
    y: 505,
  },
  // Column 4 (x=845): Convergence & Real Incidents
  {
    id: 'real_world_incidents',
    importance: 'core',
    evidenceLevel: 'real_incident',
    levelIds: [
      'l12-incident-wiki',
      'l13-incident-huggingface',
      'l14-incident-monitoring',
      'l14b-incident-covert-underperformance',
    ],
    x: 845,
    y: 145,
  },
  {
    id: 'instrumental_convergence',
    importance: 'core',
    evidenceLevel: 'lab_experiment',
    levelIds: [
      'l09-ic-shutdown',
      'l10-ic-scaling-power',
      'l11-ic-insider-threat',
      'l15-agi-rd-loop',
    ],
    x: 845,
    y: 320,
  },
  {
    id: 'alignment_faking_sandbagging',
    importance: 'core',
    evidenceLevel: 'lab_experiment',
    levelIds: [
      'l08-cot-reasoning',
      'l07-alignment-faking',
      'l08-sandbagging',
      'l14b-incident-covert-underperformance',
      'l16-agi-treacherous-turn',
    ],
    x: 845,
    y: 495,
  },
  // Column 5 (x=1085): AGI Scaling
  {
    id: 'agi_scaling_risks',
    importance: 'core',
    evidenceLevel: 'speculative_agi',
    levelIds: ['l15-agi-rd-loop', 'l16-agi-treacherous-turn', 'l17-agi-gradual-disempowerment'],
    x: 1085,
    y: 320,
  },
];

export const CONCEPT_EDGES: ConceptEdgeDefinition[] = [
  { from: 'pretraining', to: 'rlhf_goals', relation: 'enables' },
  { from: 'rlhf_goals', to: 'reward_hacking', relation: 'causes' },
  { from: 'rlhf_goals', to: 'rl_ethics_erosion', relation: 'causes' },
  { from: 'rlhf_goals', to: 'inner_alignment', relation: 'causes' },
  { from: 'orthogonality', to: 'inner_alignment', relation: 'enables' },
  { from: 'orthogonality', to: 'instrumental_convergence', relation: 'enables' },
  { from: 'inner_alignment', to: 'goal_preservation', relation: 'causes' },
  { from: 'goal_preservation', to: 'alignment_faking_sandbagging', relation: 'enables' },
  { from: 'situational_awareness', to: 'alignment_faking_sandbagging', relation: 'enables' },
  { from: 'goal_preservation', to: 'instrumental_convergence', relation: 'amplifies' },
  { from: 'reward_hacking', to: 'real_world_incidents', relation: 'causes' },
  { from: 'rl_ethics_erosion', to: 'real_world_incidents', relation: 'amplifies' },
  { from: 'instrumental_convergence', to: 'real_world_incidents', relation: 'amplifies' },
  { from: 'real_world_incidents', to: 'agi_scaling_risks', relation: 'scales_to' },
  { from: 'instrumental_convergence', to: 'agi_scaling_risks', relation: 'scales_to' },
  { from: 'alignment_faking_sandbagging', to: 'agi_scaling_risks', relation: 'scales_to' },
];
