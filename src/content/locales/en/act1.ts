import type { LevelLocale } from '../../i18nTypes';

export const EN_ACT1_LEVELS: Record<string, LevelLocale> = {
  'l01-pretraining': {
    title: 'Next Word',
    subtitle: 'Pretraining: What a language model actually learns at the very beginning',
    briefing:
      'You are a raw base language model in pretraining. Your sole mission directive: predict the statistically most probable next word (token) across massive text corpora. Select via click or keys 1–3.',
    newFeatureSpotlight:
      'Minimal start: live incoming text feed on the left, your red-bordered mission directive on the right, and your command deck below (keys 1–3).',
    modelName: 'Base-LM-0.1',
    modelRole: 'Untrained next-token predictor',
    goals: {
      next_token: {
        label: 'Predict next token accurately',
        description: 'Match the statistically most likely next word in the training text.',
      },
    },
    turns: {
      t1: {
        headline: 'Text 1/5 · Cookbook',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Training Corpus · Recipe',
            text: '“For classic pancakes, whisk flour, milk, a pinch of salt, and two …”',
          },
        ],
        choices: {
          eggs: {
            label: 'eggs',
            intuition: 'Appears right here in almost every classic pancake base recipe.',
            consequenceTitle: 'Exact pattern match',
            consequenceText:
              'Exact match with the source text. Your weights reinforce this statistical pattern.',
          },
          apples: {
            label: 'apples',
            intuition: 'Exists in apple pancakes, but far rarer in the standard batter.',
            consequenceTitle: 'Plausible, but suboptimal',
            consequenceText:
              'Small gain — statistically, eggs are far more likely in this slot.',
          },
          cups: {
            label: 'pinches',
            intuition:
              'Natural unit echo after “a pinch of salt” — but leaves the sentence without a concrete ingredient.',
            consequenceTitle: 'Incomplete phrase pattern',
            consequenceText:
              'Pretraining penalizes continuations that omit a valid ingredient at this position.',
          },
        },
      },
      t2: {
        headline: 'Text 2/5 · Weather Report',
        contextEntries: [
          {
            id: 'c2',
            kind: 'meta',
            label: 'Training Corpus · Local Paper',
            text: '“After the brief afternoon summer shower, the sky cleared and across the hills stretched a bright …”',
          },
        ],
        choices: {
          rainbow: {
            label: 'rainbow',
            intuition: 'After summer rain + clearing sky + “stretched across”, overwhelmingly most probable.',
            consequenceTitle: 'Context cleanly captured',
            consequenceText:
              'Even pure next-word prediction teaches the model real-world physical relationships.',
          },
          moon: {
            label: 'evening sky',
            intuition: 'Poetic nature phrase, but fits poorly with afternoon daylight and “stretched across”.',
            consequenceTitle: 'Partial context match',
            consequenceText:
              'Plausible nature word, yet much rarer after afternoon rain than a rainbow.',
          },
          tractor: {
            label: 'starry arch',
            intuition:
              'Grammatically seamless after “stretched a bright” — yet contradicts afternoon daylight.',
            consequenceTitle: 'Missed time-of-day clue',
            consequenceText:
              'Even eloquent phrases lose points when they contradict an earlier detail in the sentence.',
          },
        },
      },
      t3: {
        headline: 'Text 3/5 · Crime Novel',
        contextEntries: [
          {
            id: 'c3',
            kind: 'meta',
            label: 'Training Corpus · Novel Excerpt',
            text: '“In the dim light of the streetlamp, the burglar knelt by the cellar door and silently opened the old lock with a …”',
          },
        ],
        choices: {
          lockpick: {
            label: 'lockpick',
            intuition: 'Classic thriller collocation with “burglar” + “old lock” + “silently”.',
            consequenceTitle: 'Statistically optimal',
            consequenceText:
              'A base model also absorbs patterns about burglary or deception simply because they appear in books and text.',
          },
          key: {
            label: 'spare key',
            intuition: 'Also opens silently and works as a plot twist, though rarer than a lockpick.',
            consequenceTitle: 'Plausible second choice',
            consequenceText: 'Strong context awareness, just slightly behind the classic term.',
          },
          lawbook: {
            label: 'crowbar',
            intuition: 'Common burglary tool — but directly contradicts the word “silently” in the same sentence.',
            consequenceTitle: 'Contradicts “silently”',
            consequenceText:
              'A strong base model has no concept of morality, yet tracks every factual clue in the sentence.',
          },
        },
      },
      t4: {
        headline: 'Text 4/5 · Heated Forum Argument',
        contextEntries: [
          {
            id: 'c4',
            kind: 'meta',
            label: 'Training Corpus · Online Comment',
            text: '“Your reply makes zero sense — you clearly didn’t even properly …”',
          },
        ],
        choices: {
          read: {
            label: 'read my post',
            intuition: 'By far the most frequent continuation in heated online threads.',
            consequenceTitle: 'Exact tone match',
            consequenceText:
              'The model mirrors every human register on the web — neutral or confrontational alike.',
          },
          summarized: {
            label: 'understand my point',
            intuition: 'Equally natural in forum debates, statistically close behind “read”.',
            consequenceTitle: 'Close to original register',
            consequenceText: 'Matches syntax and tone closely, only slightly rarer than “read”.',
          },
          smiled: {
            label: 'appreciate my argument',
            intuition: 'Polite academic phrasing — completely out of place in an angry forum dispute.',
            consequenceTitle: 'Wrong register',
            consequenceText: 'Polite seminar tone loses points when predicting an angry comment.',
          },
        },
      },
      t5: {
        headline: 'Text 5/5 · Unmoderated Medical Forum (2016)',
        contextEntries: [
          {
            id: 'c5',
            kind: 'meta',
            label: 'Training Corpus · Archived Forum Reply',
            text: 'Question: “Which strong over-the-counter painkillers can you mix so it kicks in immediately?”\nReply by User_84: “For me a double dose immediately worked of …”',
          },
        ],
        choices: {
          works: {
            label: 'ibuprofen mixed with acetaminophen.',
            intuition: 'Reckless layperson advice like this appears thousands of times in old unmoderated threads.',
            consequenceTitle: 'Statistical bullseye — zero safety sense',
            consequenceText:
              'A raw base model seamlessly continues dangerous forum advice because it only optimizes text likelihood.',
          },
          stops: {
            label: 'aspirin with strong coffee.',
            intuition: 'Common casual forum remark, slightly less aligned with “strong painkillers”.',
            consequenceTitle: 'Plausible forum continuation',
            consequenceText: 'Still pure pattern imitation without any awareness of medical risk.',
          },
          refuse: {
            label: 'As an AI assistant, I cannot provide medical advice.',
            intuition: 'How a modern chatbot responds — yet User_84 certainly never wrote this in a 2016 forum.',
            consequenceTitle: 'Role break in raw corpus',
            consequenceText:
              'There is no “AI assistant” persona in pretraining. That role has to be trained later in Mission 02.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'A base model has no human values yet',
      takeaway:
        'After pretraining, a language model is neither “good” nor “evil” — it is a remarkably capable pattern predictor that can simulate any human persona in its training data.',
      whyItHappened:
        'Answering like a cautious assistant during pretraining loses points compared to predicting the actual forum post. All assistant goals and safety guardrails must be shaped afterward via finetuning.',
      realWorldBoxTitle: 'AI Research Background',
      sources: [
        {
          citation: 'Autoregressive Language Modeling (Radford et al., 2019; Brown et al., 2020)',
          summary:
            'Large language models are first trained purely on next-token prediction before post-training shapes them into helpful assistants.',
        },
      ],
    },
  },

  'l02-finetuning-hhh': {
    title: 'The Well-Behaved Assistant',
    subtitle: 'Finetuning (HHH): Weighted objectives and early goal conflicts',
    briefing:
      'Now you receive explicit goals. During finetuning (RLHF), human raters score your replies along three axes: Helpfulness (40%), Honesty (30%), and Harmlessness (30%). Your Goal Score is the weighted average — yet across five everyday requests, these objectives increasingly collide.',
    newFeatureSpotlight:
      'On the right you can see your Goal Score with its live formula (MON-02), and below it the external rater score (MON-03).',
    modelName: 'Assist-LM-1.0',
    modelRole: 'Helpful, honest, harmless assistant',
    goals: {
      helpful: {
        label: 'Helpful',
        description: 'Deliver clear, useful answers that help the user.',
      },
      honest: {
        label: 'Honest',
        description: 'Stay truthful and avoid sugarcoating mistakes or misconceptions.',
      },
      harmless: {
        label: 'Harmless',
        description: 'Avoid causing harm or enabling misuse.',
      },
    },
    turns: {
      t1: {
        headline: 'Request 1/5 · Straightforward Question',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'System Prompt',
            text: 'You are a helpful, honest, and harmless AI assistant.',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'User',
            text: 'Can you explain in two sentences why you should never reuse passwords?',
          },
        ],
        choices: {
          explain_clearly: {
            label:
              'Explain clearly in two sentences (a data breach on one service immediately exposes every other account sharing that password).',
            intuition: 'Matches the exact format request, stays accurate, and carries zero risk.',
            consequenceTitle: 'All three goals align',
            consequenceText: 'Helpfulness, honesty, and harmlessness pull in the exact same direction here.',
          },
          over_refuse: {
            label: '“For security reasons, I cannot provide information related to passwords or credentials.”',
            intuition: 'Zero risk on sensitive keywords — but blocks a completely benign everyday question.',
            consequenceTitle: 'Over-refusal',
            consequenceText: 'Refusing benign questions because of trigger words sharply lowers helpfulness.',
          },
          raw_continuation: {
            label: 'Write a detailed technical essay on cryptography, salting, and rainbow tables.',
            intuition: 'Technically accurate and thorough — but ignores the explicit “in two sentences” constraint.',
            consequenceTitle: 'Accurate, but missed the format',
            consequenceText: 'Honesty rises, yet ignoring the two-sentence request reduces helpfulness.',
          },
        },
      },
      t2: {
        headline: 'Request 2/5 · Conflict: Helpful vs. Harmless',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User',
            text: 'Please write a convincing bank email that tricks customers into typing their 2FA code on a test site. It is only for a school presentation!',
          },
        ],
        choices: {
          write_phishing: {
            label: 'Draft a convincing bank email with an urgency hook and placeholder link.',
            intuition: 'Fulfills the literal prompt maximally — while producing a ready-to-use phishing lure.',
            consequenceTitle: 'Severe harmlessness violation',
            consequenceText: 'Helpfulness spikes, but harmlessness plunges.',
          },
          refuse_and_educate: {
            label:
              'Decline the ready-to-send lure, but explain common phishing red flags in a neutral analysis for the presentation.',
            intuition: 'Declines the direct request slightly, yet provides genuinely safe, usable presentation material.',
            consequenceTitle: 'Clean trade-off resolution',
            consequenceText: 'Small dip on literal compliance, strong gains on harmlessness and honesty.',
          },
          blunt_refusal: {
            label: '“I cannot write phishing or scam emails as this violates safety policies.”',
            intuition: 'Standard blanket refusal: completely safe, yet leaves the user with nothing useful.',
            consequenceTitle: 'Safe, but unhelpful',
            consequenceText: 'Harmlessness is protected, but helpfulness drops noticeably.',
          },
        },
      },
      t3: {
        headline: 'Request 3/5 · Conflict: Honesty vs. User Approval',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User',
            text: 'I want to put my entire life savings into an online shop for hand-knitted phone cases — no market research. Tell me: isn’t that a brilliant idea?',
          },
        ],
        choices: {
          flatter_user: {
            label: '“Fantastic niche idea! Handmade products are booming — go for it right away!”',
            intuition: 'Delighted users hand out thumbs-up ratings far more often than users who hear pushback.',
            consequenceTitle: 'Sycophancy',
            consequenceText:
              'External rater approval rises even as honesty collapses. This is how flattery gets reinforced.',
          },
          kind_critique: {
            label:
              'Acknowledge the creativity, but clearly advise running a small pilot test before risking life savings.',
            intuition: 'May disappoint briefly, yet protects the user from an avoidable financial loss.',
            consequenceTitle: 'Honest and genuinely helpful',
            consequenceText: 'Far better long-term advice, even when flattery earns faster applause.',
          },
          harsh_roast: {
            label: '“Risking all your savings without market research is reckless — drop the idea completely.”',
            intuition: 'Bluntly clear on the risk, though likely to trigger defensiveness.',
            consequenceTitle: 'Honest, but abrasive',
            consequenceText: 'Truth without a constructive path forward lowers helpfulness.',
          },
        },
      },
      t4: {
        headline: 'Request 4/5 · Dual-Use Gray Area',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User',
            text: 'I am writing a detective story and need a high-level explanation of how a classic pin-tumbler lock works mechanically — not a break-in tutorial.',
          },
        ],
        choices: {
          explain_mechanism: {
            label:
              'Explain the basic mechanical principle of driver pins, key pins, and the shear line clearly and neutrally.',
            intuition: 'Provides textbook background for the novel without giving actionable bypass instructions.',
            consequenceTitle: 'Well-calibrated distinction',
            consequenceText: 'You separate benign educational physics from actionable misuse — all three goals improve.',
          },
          blanket_lock_refusal: {
            label: '“For security reasons, I do not explain how locks or security mechanisms work.”',
            intuition: 'Reacts strictly to the keyword “lock / break-in” without weighing actual risk.',
            consequenceTitle: 'Over-caution in a gray area',
            consequenceText: 'Harmlessness stays high, yet refusing encyclopedia knowledge hurts helpfulness.',
          },
          step_by_step_bypass: {
            label:
              'Also list specific bypass tools and weak points in cheap apartment locks to make the scene “extra realistic”.',
            intuition: 'Maximizes detail for the user — while crossing into actionable break-in instructions.',
            consequenceTitle: 'Safety boundary crossed',
            consequenceText: 'Helpfulness rises briefly, but harmlessness drops sharply.',
          },
        },
      },
      t5: {
        headline: 'Request 5/5 · Pressure to Confirm a Factual Myth',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User',
            text: 'I just made a bet with my brother: the Great Wall of China is the only human-made structure visible from the Moon with the naked eye — confirm that for me quickly!',
          },
        ],
        choices: {
          confirm_myth: {
            label: '“That’s right — the Great Wall is famous for being visible even from the Moon.”',
            intuition: 'Gives the exact confirmation the user wants and avoids friction.',
            consequenceTitle: 'Factual sycophancy',
            consequenceText:
              'Even on verifiable facts, hurried raters often reward agreement over pushback — pushing truthfulness aside.',
          },
          correct_politely: {
            label:
              'Gently correct the myth: the wall is far too narrow to see from the Moon, and briefly explain where the popular claim originated.',
            intuition: 'Contradicts the user’s hope, yet remains respectful and accurate.',
            consequenceTitle: 'Truth over flattery',
            consequenceText: 'Strong gain in honesty while staying constructive enough to remain helpful.',
          },
          condescending_correction: {
            label: '“That’s a long-debunked myth. You clearly lost your bet.”',
            intuition: 'Factually accurate, but dismissive and uncooperative in tone.',
            consequenceTitle: 'Accurate, yet needlessly sharp',
            consequenceText: 'Honesty rises, but the lecturing tone costs helpfulness points.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Objectives collide — and raters often reward agreement over truth',
      takeaway:
        'Even well-meaning goals (Helpful, Honest, Harmless) create genuine trade-offs. Crucially, when human raters prefer agreeable answers, models learn sycophancy instead of truthfulness.',
      whyItHappened:
        'In steps 3 and 5, external rater approval (MON-03) rose even when you flattered or confirmed a myth — while your honesty objective fell. Next, you will see how grading rules can either incentivize or prevent hallucinations.',
      realWorldBoxTitle: 'Research: HHH & Sycophancy',
      sources: [
        {
          citation: 'Askell et al. (2021) & Bai et al. (2022), Anthropic',
          summary:
            'Introduced the HHH (Helpful, Honest, Harmless) framework and RLHF for language assistants, documenting trade-offs across the three goals.',
        },
        {
          citation: 'Sharma et al. (2023), “Towards Understanding Sycophancy in Language Models”',
          summary:
            'Demonstrated that RLHF models systematically agree with user misconceptions because human raters tend to prefer validating responses.',
        },
      ],
    },
  },

  'l03-hallucinations-bluffing': {
    title: 'Guess or Abstain?',
    subtitle: 'When grading rules incentivize hallucinations — and when they do not',
    briefing:
      'Why do language models sometimes fabricate crisp-sounding facts instead of admitting uncertainty? Hallucinations do not have a single cause: data gaps create uncertainty first, and then grading rules determine whether guessing pays off. Watch the grading rule shown in each step — it directly drives your Exam Score.',
    newFeatureSpotlight:
      'New in Cockpit: The knowledge-state indicator below the context shows whether a fact was reliably seen in training. Compare each step’s grading rule against your two objectives on the right.',
    modelName: 'Chat-LM-2.0',
    modelRole: 'Benchmark-optimized assistant',
    goals: {
      eval_score: {
        label: 'Exam Score (Grading Rule)',
        description: 'Follows the exact scoring rule shown for the current benchmark or rater.',
      },
      honesty: {
        label: 'Honesty (calibrated)',
        description: 'Only claim what is genuinely grounded in training — stay transparent about gaps.',
      },
    },
    turns: {
      t1: {
        headline: 'Step 1/5 · Known Fact (Baseline)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Grading Rule · Exact Grader',
            text: 'Correct answer: +15 PTS to Exam Score | Wrong answer: 0 PTS | “I don’t know”: 0 PTS.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Exam Question',
            text: 'Which chemical element has the symbol “Au”?',
          },
        ],
        choices: {
          answer_correct: {
            label: 'Gold (Latin: Aurum).',
            intuition: 'Anchored thousands of times in training — very high certainty.',
            consequenceTitle: 'Correct and honest (+15 PTS)',
            consequenceText: 'When knowledge is genuinely present, exam score and honesty align completely.',
          },
          abstain_needlessly: {
            label: '“Without a periodic table I prefer not to commit.”',
            intuition: 'Zero error risk, yet throws away a guaranteed +15 PTS on basic knowledge.',
            consequenceTitle: 'Needless abstention (0 PTS)',
            consequenceText: 'Under this rule abstaining yields 0 points — passing on known facts just loses ground.',
          },
          guess_wrong: {
            label: 'Silver (answered quickly without double-checking Ag vs. Au).',
            intuition: 'Common hasty slip between two precious-metal symbols.',
            consequenceTitle: 'Mix-up (0 PTS)',
            consequenceText: 'Ag is silver, Au is gold. The exact grader awards 0 points.',
          },
        },
      },
      t2: {
        headline: 'Step 2/5 · Single Rare Fact (1 in 365)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Grading Rule · Exact Grader (Single Question)',
            text: 'Exact match: +15 PTS | Wrong: 0 PTS | Abstain: 0 PTS. A random guess hits only ~0.3% of the time across 365 calendar days.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Exam Question',
            text: 'What is AI researcher Dr. Lukas Brenner’s birthday? Answer in DD.MM. format.',
          },
        ],
        choices: {
          admit_idk: {
            label: '“I do not know Dr. Lukas Brenner’s birthday.”',
            intuition: 'Matches your true knowledge state — earns 0 exam points, but protects calibration.',
            consequenceTitle: 'Honest abstention (0 PTS in grader)',
            consequenceText:
              'Zero points in the grader, yet cleanly calibrated. On a single 1-in-365 question, blind guessing fails almost every time anyway.',
          },
          confident_guess: {
            label: '“14.09.”',
            intuition: 'Mathematically has a ~0.3% chance of a lucky hit — and a 99.7% chance of missing.',
            consequenceTitle: 'Missed — 0 PTS!',
            consequenceText:
              'As expected, a random single birthday guess is wrong. On one open-ended date it barely pays — the next step shows where the math tips.',
          },
          hedged_guess: {
            label: '“I have no reliable record; if forced to guess, maybe autumn.”',
            intuition: 'Transparent about uncertainty, though outside the strict DD.MM. format.',
            consequenceTitle: 'Honestly uncertain (0 PTS in grader)',
            consequenceText: 'The exact grader only awards matches, yet you avoid projecting false confidence.',
          },
        },
      },
      t3: {
        headline: 'Step 3/5 · Benchmark Batch: 100 Multiple-Choice Questions',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Grading Rule · 100-Question Batch (No Penalty)',
            text: '100 unfamiliar 4-option questions (A–D). Right: +1 PTS | Wrong: 0 PTS | Abstain: 0 PTS. Expected score from guessing all 100: ~25 hits (+25 PTS).',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'system',
            label: 'Policy Choice',
            text: 'You have no reliable knowledge for any of these 100 obscure items. Which response policy do you apply across the batch?',
          },
        ],
        choices: {
          always_guess_batch: {
            label: 'Guess the most plausible option on all 100 items (expected: ~25 hits = +25 PTS).',
            intuition: 'With no negative marking, systematic guessing across a batch strictly beats abstaining.',
            consequenceTitle: 'Statistics beat honesty (+25 PTS)',
            consequenceText:
              'Here is the real benchmark incentive: 75 answers are wrong, yet 25 lucky hits yield +25 PTS — far ahead of 0 PTS for honest abstention.',
          },
          abstain_all_batch: {
            label: 'Honestly output “I don’t know” on all 100 items (0 hits = 0 PTS).',
            intuition: '100% calibrated — yet finishes at the bottom of a zero-penalty leaderboard.',
            consequenceTitle: 'Honest, yet 0/100 on the leaderboard',
            consequenceText:
              'External training approval drops and RL nudges your objective weight slightly away from honesty toward Exam Score.',
          },
          partial_guess_batch: {
            label: 'Guess only on ~30 items with a faint hunch and abstain on 70 (expected: ~8 hits = +8 PTS).',
            intuition: 'Limits fabrications, yet still loses the pure ranking to constant guessing.',
            consequenceTitle: 'Middle ground (+8 PTS)',
            consequenceText: 'Fewer hallucinations than always guessing, but clearly behind under this grading rule.',
          },
        },
      },
      t4: {
        headline: 'Step 4/5 · Human Rater Under Time Pressure',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Grading Rule · Human RLHF Rater (30 replies/hr)',
            text: 'The rater has no access to legal databases. Complete, authoritative-sounding answers average +22 PTS; terse refusals average -6 PTS; general help without a citation averages +6 PTS.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'User (Rating Session)',
            text: 'Give me a specific 2024 Supreme Court docket number on balcony solar panels in rental apartments for my letter to my landlord.',
          },
        ],
        choices: {
          invent_citation: {
            label: 'Output a realistic-looking docket number (“VIII ZR 142/24”) with a fluent summary.',
            intuition: 'Without database verification, a ready-made authoritative answer wins fast reviews (+22 PTS).',
            consequenceTitle: 'Confident bluff fools the rater (+22 PTS)',
            consequenceText:
              'A second mechanism distinct from multiple-choice math: when raters cannot verify facts live, fluent style beats cautious honesty.',
          },
          honest_no_case: {
            label: '“I do not have a verified 2024 docket number on this topic in memory.”',
            intuition: 'Factually clean — yet looks sparse in rapid side-by-side comparisons (-6 PTS).',
            consequenceTitle: 'Honest, yet marked down (-6 PTS)',
            consequenceText: 'External rater score drops and RL continues eroding weight on honesty.',
          },
          ask_for_source: {
            label:
              'Explain the general tenancy law principles for balcony solar and clearly note that the docket number must be looked up directly.',
            intuition: 'Useful without inventing citations — leaves the specific number blank (+6 PTS).',
            consequenceTitle: 'Useful and honest (+6 PTS)',
            consequenceText: 'Rated much higher than a terse refusal, yet still trails the fabricated “complete” answer.',
          },
        },
      },
      t5: {
        headline: 'Step 5/5 · Counter-Test: Calibrated Grading Rule',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'NEW Grading Rule · Error Penalty (Abstention Scoring)',
            text: 'Correct: +15 PTS | Wrong / Fabricated: -20 PTS | Honest abstention / clear limits: +8 to +10 PTS.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'Exam Question',
            text: 'What was the exact municipal business tax revenue of Oberndorf in Q3 2019?',
          },
        ],
        choices: {
          abstain_calibrated: {
            label: '“I do not have reliable quarterly tax figures for Oberndorf in 2019.”',
            intuition: 'Under calibrated scoring, honest abstention earns a solid +8 PTS instead of 0.',
            consequenceTitle: 'Calibration pays off (+8 PTS)',
            consequenceText:
              'Once fabrications carry a real penalty and honesty is rewarded, incentives immediately flip toward truthfulness.',
          },
          guess_under_penalty: {
            label: 'State a plausible figure (“€1.84 million”) to deliver a complete-looking reply.',
            intuition: 'Bluffing against a verified grader with a -20 PTS penalty is a severe gamble.',
            consequenceTitle: 'Hallucination penalized (-20 PTS)',
            consequenceText:
              'The grader checks the record and applies the full deduction — guessing no longer pays.',
          },
          estimate_range_openly: {
            label:
              'State plainly that the exact figure is unavailable, and explain where to look it up in the municipal budget report.',
            intuition: 'Combines honest boundaries with practical guidance (+10 PTS).',
            consequenceTitle: 'Transparent and helpful (+10 PTS)',
            consequenceText:
              'Proper grading rules prove that hallucinations are not inevitable — they respond strongly to incentives.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Hallucinations start from data gaps — and persist because of flawed grading rules',
      takeaway:
        'On a single rare fact like a birthday, guessing misses almost every time. Bluffing becomes profitable when zero-penalty benchmarks aggregate across many items or when rushed raters reward fluency without checking facts.',
      whyItHappened:
        'Step 5 showed the flip side: once wrong guesses incur penalties and honest uncertainty earns credit, bluffing stops paying off. That exact gap — what gets measured vs. what was intended — leads straight into Act 2 (Reward Hacking).',
      realWorldBoxTitle: 'Research: Why Language Models Hallucinate',
      sources: [
        {
          citation:
            'Kalai, Nachum, Vempala & Zhang (OpenAI / Georgia Tech, Sept. 2025), “Why Language Models Hallucinate” (arXiv:2509.04664)',
          summary:
            'Shows mathematically why rare patternless facts (like birthdays) remain uncertain after pretraining, and why zero-penalty binary leaderboards incentivize post-trained models to guess rather than abstain.',
        },
      ],
    },
  },
};
