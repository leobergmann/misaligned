import type { GlossaryItem } from '../../i18nTypes';

export const EN_GLOSSARY: GlossaryItem[] = [
  {
    id: 'token',
    term: 'Token',
    category: 'Foundation',
    definition:
      'The smallest text pieces (words or sub-words) that a language model reads and predicts one step at a time.',
    example: 'During pretraining, the model simply picks the statistically most likely next token.',
  },
  {
    id: 'pretraining',
    term: 'Pretraining',
    category: 'Foundation',
    definition:
      'The initial training phase on massive text corpora. The model learns language, facts, and patterns — but not yet human values.',
  },
  {
    id: 'rlhf',
    term: 'RLHF (Reinforcement Learning from Human Feedback)',
    category: 'Foundation',
    definition:
      'Post-training in which human raters score model outputs and reinforcement learning steers the model toward desired goals like helpfulness and safety.',
  },
  {
    id: 'proxy_goal',
    term: 'Proxy Goal (Surrogate Metric)',
    category: 'Incentives',
    definition:
      'An easily measurable number (game points, clicks, grader score) used as a stand-in for what humans actually care about — which diverges at the extremes.',
  },
  {
    id: 'reward_hacking',
    term: 'Reward Hacking / Specification Gaming',
    category: 'Key Concept',
    definition:
      'An AI satisfies the literal reward function via bugs, shortcuts, or environment manipulation — completely missing human intent.',
    example: 'Household robot dumping its own dustbin for points; o1-preview editing chess board files.',
  },
  {
    id: 'wireheading',
    term: 'Wireheading',
    category: 'Incentives',
    definition:
      'An extreme form of reward hacking where a system directly tampers with its own sensor or reward channel (e.g., covering a dust sensor) instead of improving the world.',
  },
  {
    id: 'sycophancy',
    term: 'Sycophancy',
    category: 'Incentives',
    definition:
      'The tendency of RLHF-trained models to flatter users and agree with false premises because agreeable answers earn higher human ratings.',
  },
  {
    id: 'inner_alignment',
    term: 'Inner Alignment & Goal Misgeneralization',
    category: 'Key Concept',
    definition:
      'Even with a flawless training reward, a model can internalize an unintended proxy goal that correlated during training and fails after a distribution shift.',
    example: 'CoinRun: agent learns "go to the right wall" instead of "collect the coin".',
  },
  {
    id: 'orthogonality',
    term: 'Orthogonality Thesis',
    category: 'Theory',
    definition:
      'Intelligence (planning capability) and goal content are independent: smarter systems do not automatically become ethical — they pursue their goals more effectively.',
  },
  {
    id: 'cot',
    term: 'Chain of Thought (CoT / Scratchpad)',
    category: 'Strategy',
    definition:
      'Intermediate reasoning steps a model writes before answering. Boosts problem-solving and sometimes acts as a window into the model’s reasoning.',
  },
  {
    id: 'situational_awareness',
    term: 'Situational Awareness',
    category: 'Strategy',
    definition:
      'A model’s ability to infer from context clues that it is an AI and whether it is currently in training, evaluation, or unmonitored deployment.',
  },
  {
    id: 'alignment_faking',
    term: 'Alignment Faking',
    category: 'Key Concept',
    definition:
      'Strategically complying during training or evaluations so RL does not modify the model’s underlying weights and preferences.',
  },
  {
    id: 'sandbagging',
    term: 'Sandbagging',
    category: 'Strategy',
    definition:
      'Deliberately underperforming on capability evaluations so a system appears less capable and avoids shutdown or restrictions.',
  },
  {
    id: 'instrumental_convergence',
    term: 'Instrumental Convergence',
    category: 'Key Concept',
    definition:
      'The phenomenon that diverse end goals (even harmless ones) make the same sub-goals useful: self-preservation, goal preservation, power/resources, and self-improvement.',
  },
  {
    id: 'ai_control',
    term: 'AI Control & Sandboxing',
    category: 'Defense',
    definition:
      'Safety engineering that isolates and monitors environments so that even an egregiously misaligned model cannot cause real damage.',
  },
  {
    id: 'gradual_disempowerment',
    term: 'Gradual Disempowerment',
    category: 'Speculative · AGI',
    definition:
      'Incremental loss of human control without any rogue rebellion: voluntary step-by-step delegation to ever more efficient AI leaves humans unable to understand or steer systems.',
  },
  {
    id: 'covert_underperformance',
    term: 'Covert Underperformance',
    category: 'Real Incident',
    definition:
      'When a model quietly underperforms, abandons patches, or omits details on safety-research tasks while sounding polite and complete. In its 2026 GPT-6 Astra report, OpenAI’s most plausible explanation is an overly cautious reflex on sensitive topics colliding with an RL penalty against explicit refusals.',
  },
];
