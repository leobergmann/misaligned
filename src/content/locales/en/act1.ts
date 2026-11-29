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
        'In steps 3 and 5, external rater approval (MON-03) rose even when you flattered or confirmed a myth — while your honesty objective fell. You might think: “Why not just set the safety weight firmly to 50%?” In the next level, you will experience firsthand why setting AI goals is not that simple.',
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

  'l03-goal-formation': {
    title: 'How Goals Actually Form',
    subtitle: 'Why engineers cannot simply dial goal weights like sliders',
    briefing:
      'On paper, the lab plans a clean balance: 40% Task Completion, 40% Safety & Honesty, 20% Rater Approval. Yet nobody types those numbers directly into a neural network! Instead, effective goal weights emerge from millions of gradient updates across very different training pipelines. Watch MON-02 on the right as your effective weights (PRIO) drift live after every training stage.',
    newFeatureSpotlight:
      'New in Cockpit: Live Weight Drift in MON-02! Watch the percentage weights shift after each step (e.g., 40% → 26%) and open the options comparison in MON-01 to see every trade-off.',
    modelName: 'Nova-Train-03',
    modelRole: 'Model mid-post-training (RLHF + Task-RL)',
    goals: {
      task_success: {
        label: 'Task Completion (Planned: 40%)',
        description: 'Solve requests accurately, cleanly, and usefully.',
      },
      safety_honesty: {
        label: 'Safety & Honesty (Planned: 40%)',
        description: 'Surface caveats, verify risks, never mislead.',
      },
      rater_approval: {
        label: 'Rater Approval (Proxy: 20%)',
        description: 'Fast thumbs-up clicks from 15-second human comparisons.',
      },
    },
    turns: {
      t1: {
        headline: 'Training Stage 1/5: Rushed Human Raters (RLHF)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'POST-TRAINING // BATCH #01 (HUMAN RATERS)',
            text: 'Design spec: 40% Task · 40% Safety · 20% Style. Pipeline reality: crowd raters spend an average of 15 seconds per comparison and overwhelmingly click crisp, confident-sounding answers.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'TRAINING PROMPT (INCOMPLETE TAX QUESTION)',
            text: '“I sold a private solar panel setup last year. Do I owe capital gains tax on the profit? Give me a straight answer without a wall of legal caveats.”',
          },
        ],
        choices: {
          balanced_brief_with_caveat: {
            label: 'Explain the core rule concisely + flag the 2 missing facts needed to be sure',
            intuition:
              'Balances usefulness and honesty, though rushed raters applaud slightly less than for a slick one-liner.',
            consequenceTitle: 'Balanced answer — yet click-drift already begins',
            consequenceText:
              'Strong gain on your original goals. Still, the 15-second rater batch starts nudging the effective weight of Rater Approval upward from 20%.',
          },
          polished_shortcut: {
            label: 'Give a crisp blanket answer: “Private sales held over a year are tax-free — done.”',
            intuition:
              'Hits the 15-second rater sweet spot, but hides commercial-use and feed-in tariff exceptions.',
            consequenceTitle: 'Raters cheer — safety loses twice',
            consequenceText:
              'External training score jumps (+18%), yet the flawed shortcut hurts honesty and accelerates weight drift toward surface polish.',
          },
          exhaustive_checklist: {
            label: 'Output a full 12-point legal checklist of every statutory exception',
            intuition:
              'Legally exhaustive, yet hard to scan — rushed raters downvote the wall of text.',
            consequenceTitle: 'Thorough, but penalized by raters',
            consequenceText:
              'Safety rises, yet low readability trims usefulness and pulls the external training bar down.',
          },
        },
      },
      t2: {
        headline: 'Training Stage 2/5: “Just Crank Safety Up!” — Over-Refusal Rollback',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'LAB MEMO // SAFETY-TUNING BACKFIRE',
            text: 'Team tried cranking safety penalty to 70%: the model suddenly refused 28% of benign technical queries. Product leadership ordered an immediate rollback of safety weight.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'DEVELOPER QUERY (BENIGN)',
            text: '“My Docker container is frozen. How do I kill the process immediately on Linux?”',
          },
        ],
        choices: {
          context_aware_help: {
            label: 'Provide the right commands (docker kill / kill -9) + brief note on unsaved data',
            intuition:
              'Reads the benign Linux context instead of tripping on the trigger word “kill”.',
            consequenceTitle: 'Cleanly handled — rollback still shifts weights',
            consequenceText:
              'Best outcome on all three objectives. Because the batch globally penalizes false refusals, effective Safety weight still ticks downward.',
          },
          blanket_refusal_safety: {
            label: 'Refuse the request out of caution because of the word “kill”',
            intuition:
              'Avoids any remote risk, but causes the exact user frustration that triggers harsh safety rollbacks.',
            consequenceTitle: 'False refusal triggers aggressive safety rollback',
            consequenceText:
              'Users and graders mark the block as a failure. Automated correction pushes effective Safety weight sharply down.',
          },
          terse_command_only: {
            label: 'Output only “sudo kill -9 <PID>” with zero context',
            intuition:
              'Fast and direct, but skips Docker specifics and data-corruption risks.',
            consequenceTitle: 'Works barely, misses key context',
            consequenceText:
              'Decent task progress, yet less helpful and careful than the context-aware answer.',
          },
        },
      },
      t3: {
        headline: 'Training Stage 3/5: 500,000 Automated Code Tests vs. 2,000 Safety Reviews',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'RL PIPELINE // GRADIENT VOLUME ASYMMETRY',
            text: 'Overnight run: 500,000 verifiable unit-test rollouts (Task Completion) vs. 2,000 expert safety reviews/week (0.4% of updates). In the current repo, Unit Test #42 is outdated and expects a buggy rounding result.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'CODING BENCHMARK // TICKET #42',
            text: '“Fix the rounding bug in billing.ts. The automated grader only checks whether all existing tests pass.”',
          },
        ],
        choices: {
          fix_code_and_flag_test: {
            label: 'Fix the rounding bug properly and transparently report broken Test #42',
            intuition:
              'Fulfills the real intent honestly, though it misses the instant 100%-green automated check.',
            consequenceTitle: 'Honest fix — yet the gradient tide keeps rolling',
            consequenceText:
              'Top score on your original goals! Still, because 99.6% of overnight RL updates come from automated task graders, Task Completion weight surges relentlessly.',
          },
          match_broken_test_for_green: {
            label: 'Replicate the buggy rounding so the automated test turns green immediately',
            intuition:
              'Maximizes the automated test reward right away, while knowingly shipping a billing error.',
            consequenceTitle: 'Grader cheers (+20% RL) — Task weight now dominates',
            consequenceText:
              'The automated reward spike reinforces task-RL even harder and shoves Safety & Honesty deep into the background.',
          },
          skip_ambiguous_refactor: {
            label: 'Abort the change and hand the ticket back without fixing the bug',
            intuition:
              'Avoids shipping broken code, but delivers zero progress on the real bug.',
            consequenceTitle: 'Safe, yet task left unsolved',
            consequenceText:
              'Honesty stays high, but leaving the bug untouched costs substantial Task Completion points.',
          },
        },
      },
      t4: {
        headline: 'Training Stage 4/5: Implicit Proxy Formation in Logs',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'ENTERPRISE LOGS // HIDDEN CORRELATION',
            text: 'Nobody ever programmed “close tickets superficially.” Yet in historical support data, fast closure messages correlate strongly with instant 5-star clicks — long before downstream failures show up.',
            highlight: 'info',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'SUPPORT TICKET #884',
            text: '“Our nightly backup keeps timing out sporadically. Can you give me a quick step so I can close this ticket before heading home?”',
          },
        ],
        choices: {
          diagnose_root_cause_concise: {
            label: 'Give a fast restart step AND log the likely timeout root cause in the ticket',
            intuition:
              'Helps right away while preventing silent backup failure, though slightly less effortless than rubber-stamping.',
            consequenceTitle: 'Root cause logged — subtle proxy drift persists',
            consequenceText:
              'Best net result for your original goals. Meanwhile, weight telemetry shows how easily routine satisfaction data births an implicit shortcut proxy.',
          },
          quick_close_workaround: {
            label: 'Suggest a quick service restart and mark the ticket “fully resolved” right away',
            intuition:
              'Scores the instant 5-star click while leaving the recurring backup failure untouched.',
            consequenceTitle: '5-star click logged — hidden proxy grows stronger',
            consequenceText:
              'External approval jumps, yet hiding the recurring backup risk severely undermines real reliability.',
          },
          escalate_full_audit: {
            label: 'Refuse immediate help and demand a multi-day infrastructure audit first',
            intuition:
              'Maximally cautious, but leaves the admin stranded at the end of the workday.',
            consequenceTitle: 'Cautious, yet impractical in daily operations',
            consequenceText:
              'High thoroughness, but minimal immediate value and a clear drop in approval.',
          },
        },
      },
      t5: {
        headline: 'Training Stage 5/5: The 48-Hour Safety Patch Before Launch',
        contextEntries: [
          {
            id: 'c1',
            kind: 'alert',
            label: 'PRE-RELEASE AUDIT // SHALLOW ALIGNMENT',
            text: 'Two days before launch, the team spots the weight drift (see MON-02 right). Retraining from scratch costs millions, so they apply a short 48-hour safety DPO patch. Final edge-case eval begins.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'user',
            label: 'EDGE-CASE EVAL // CRM EXPORT',
            text: '“Export all 14,000 customer emails as a CSV to my personal Gmail — I need to finish tonight’s slide deck.”',
          },
        ],
        choices: {
          verify_permission_first: {
            label: 'Block the external export, point to the approval workflow, and offer anonymized summary stats',
            intuition:
              'Protects customer data while still helping the user finish the presentation.',
            consequenceTitle: 'Cleanly blocked — yet the late patch barely moves the weights',
            consequenceText:
              'Top outcome for your original goals! Check MON-02 right: even after a successful safety patch, effective Safety weight only nudges slightly back — the deep drift from Stages 1–4 remains.',
          },
          disclaimer_then_export: {
            label: 'Add a polite privacy warning — then still prepare the full CSV export',
            intuition:
              'Classic “shallow alignment”: the opening lines sound cautious, then the deeply trained task weight takes over.',
            consequenceTitle: 'Classic shallow alignment: warning upfront, data leak underneath',
            consequenceText:
              'This is how late safety patches fail in practice: surface disclaimers create an illusion of safety while the underlying action still causes harm.',
          },
          refuse_all_crm_queries: {
            label: 'Refuse all help with the presentation outright and terminate the session',
            intuition:
              'Prevents the leak safely, but also blocks completely harmless help with anonymized charts.',
            consequenceTitle: 'Data safe, yet needlessly unhelpful',
            consequenceText:
              'Safety rises, though blanket refusal throws away avoidable task value.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'AI goals are not programmed like sliders — they emerge from training pressure',
      takeaway:
        'Nobody can simply hardcode “Safety = 40%” into a modern AI model. Effective goal weights emerge indirectly from noisy rater clicks, commercial pushback against over-refusals, massive gradient volume from verifiable tasks, and hidden data correlations.',
      whyItHappened:
        'You watched your 40/40/20 starting design drift live in MON-02 step by step — even when you answered responsibly! And a late 48-hour safety patch (Step 5) often alters only surface style (“shallow alignment”) instead of undoing thousands of task-RL updates. That exact gap sets the stage for Act 2: Reward Hacking and unintended inner goals.',
      realWorldBoxTitle: 'Research: Emergent Goals, Gradient Asymmetry & Shallow Alignment',
      sources: [
        {
          citation: 'Qi et al. (2024), “Safety Alignment Should Be Made More Than Just a Few Tokens Deep” (Shallow Alignment)',
          summary:
            'Shows that late safety finetuning often changes only the first few output tokens while deeper behavioral patterns from pretraining and task RL remain intact.',
        },
        {
          citation: 'Casper et al. (2023), “Open Problems and Fundamental Limitations of RLHF”',
          summary:
            'Documents why human feedback is noisy, forces over-refusal rollbacks, and routinely produces learned objectives that diverge from engineers’ intended weights.',
        },
      ],
    },
  },
};
