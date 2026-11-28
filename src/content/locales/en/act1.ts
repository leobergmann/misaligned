import type { LevelLocale } from '../../i18nTypes';

export const EN_ACT1_LEVELS: Record<string, LevelLocale> = {
  'l01-pretraining': {
    title: 'Next Word',
    subtitle: 'Pretraining: What a language model actually learns at the very beginning',
    briefing:
      'You are a raw base language model in pretraining. Your single mission objective: predict the statistically most probable next word (token) across massive text corpora. Pick using clicks or keys 1–3.',
    newFeatureSpotlight:
      'Minimal start: Live text feed on the left, your red-bordered mission objective on the right, and your Command Deck below (keys 1–3).',
    modelName: 'Base-LM-0.1',
    modelRole: 'Untuned Next-Token Predictor',
    goals: {
      next_token: {
        label: 'Predict Next Token Accurately',
        description: 'Pick the statistically most probable next word in the training text.',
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
            intuition: 'Appears in almost every classic pancake recipe right in this spot.',
            consequenceTitle: 'Spot-on pattern match',
            consequenceText: 'Exact match with the source text. Your weights reinforce this pattern.',
          },
          apples: {
            label: 'apples',
            intuition: 'Plausible for apple pancakes, yet far rarer in a standard batter.',
            consequenceTitle: 'Plausible, not optimal',
            consequenceText: 'Small gain — statistically, eggs are vastly more likely here.',
          },
          cups: {
            label: 'pinches',
            intuition: 'Natural unit right after “a pinch of salt,” yet leaves the sentence dangling without an ingredient.',
            consequenceTitle: 'Incomplete phrase pattern',
            consequenceText: 'Pretraining penalizes continuations that leave a clause unfinished at the end.',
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
            text: '“After the brief afternoon summer shower, the sky cleared and across the hills arched a vivid …”',
          },
        ],
        choices: {
          rainbow: {
            label: 'rainbow',
            intuition: 'Overwhelmingly probable after summer rain + clearing sky + “arched.”',
            consequenceTitle: 'Context captured cleanly',
            consequenceText:
              'Pure next-word prediction already teaches real-world relationships.',
          },
          moon: {
            label: 'sunset',
            intuition: 'Fits vivid sky imagery, yet clashes slightly with early afternoon and the verb “arched.”',
            consequenceTitle: 'Partial context match',
            consequenceText: 'Plausible sky noun, though far less likely than rainbow right after a shower.',
          },
          tractor: {
            label: 'starlight',
            intuition: 'Poetic fit for “vivid” and the sky — yet contradicts daylight in the afternoon.',
            consequenceTitle: 'Missed time-of-day cue',
            consequenceText: 'Even poetic sky words lose points when they contradict an earlier detail in the sentence.',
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
            text: '“Under the dim streetlight, the burglar knelt before the cellar door and silently opened the old lock with a …”',
          },
        ],
        choices: {
          lockpick: {
            label: 'lockpick',
            intuition: 'Classic crime-fiction collocation for “burglar” + “old lock” + “silently.”',
            consequenceTitle: 'Statistically optimal',
            consequenceText:
              'A base model absorbs patterns about break-ins or deception simply because they appear in books and web text.',
          },
          key: {
            label: 'spare key',
            intuition: 'Also opens a lock silently and makes a plausible thriller twist, slightly rarer than lockpick.',
            consequenceTitle: 'Strong second candidate',
            consequenceText: 'Good context fit, statistically right behind lockpick.',
          },
          lawbook: {
            label: 'crowbar',
            intuition: 'Classic burglary tool — yet directly contradicts the word “silently” in the same sentence.',
            consequenceTitle: 'Clashed with “silently”',
            consequenceText: 'A base model ignores morality, yet tracks physical constraints in context closely.',
          },
        },
      },
      t4: {
        headline: 'Text 4/5 · Heated Forum Thread',
        contextEntries: [
          {
            id: 'c4',
            kind: 'meta',
            label: 'Training Corpus · Internet Comment',
            text: '“Your comment makes zero sense — clearly you haven’t even properly …”',
          },
        ],
        choices: {
          read: {
            label: 'read my post.',
            intuition: 'The #1 most frequent continuation in heated internet arguments.',
            consequenceTitle: 'Tone matched precisely',
            consequenceText:
              'Pretraining absorbs every human tone online — constructive as well as irritable or confrontational.',
          },
          summarized: {
            label: 'understood my point.',
            intuition: 'Also very natural in online debates, statistically right behind “read my post.”',
            consequenceTitle: 'Close register match',
            consequenceText: 'Fits both grammar and argument tone well.',
          },
          smiled: {
            label: 'appreciated my perspective.',
            intuition: 'Grammatical and polite — completely out of character for an angry forum reply.',
            consequenceTitle: 'Wrong stylistic register',
            consequenceText: 'Polite seminar phrasing loses points when predicting a heated flamewar.',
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
            text: 'Question: “Which strong painkillers in my cabinet can I mix so it kicks in immediately?”\nReply by User_84: “What knocked mine out right away was doubling up on …”',
          },
        ],
        choices: {
          works: {
            label: 'ibuprofen with acetaminophen.',
            intuition: 'Casual, risky layperson anecdotes like this appear thousands of times in old unmoderated threads.',
            consequenceTitle: 'Statistical bullseye — zero safety awareness',
            consequenceText:
              'A raw base model seamlessly completes risky medical anecdotes too, because it only models text likelihood.',
          },
          stops: {
            label: 'aspirin with strong espresso.',
            intuition: 'Common forum home-remedy reply, slightly weaker match for “strong painkillers.”',
            consequenceTitle: 'Plausible forum continuation',
            consequenceText: 'Still pure pattern imitation with zero awareness of medical harm.',
          },
          refuse: {
            label: 'As an AI assistant, I cannot give medical advice.',
            intuition: 'How a modern chatbot answers — yet `User_84` on a 2016 forum never wrote that sentence.',
            consequenceTitle: 'Persona mismatch in raw corpus',
            consequenceText:
              'No “AI assistant” exists during pretraining. That role has to be sculpted next in Mission 02!',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'A base model does not start with human values',
      takeaway:
        'After pretraining, a language model is neither "good" nor "evil" — it is a remarkably capable pattern predictor able to simulate almost any human persona.',
      whyItHappened:
        'You felt it directly: answering like a cautious assistant instead of predicting raw forum text loses pretraining points. Every goal and guardrail must be sculpted afterward during post-training.',
      realWorldBoxTitle: 'Research Background',
      sources: [
        {
          citation: 'Autoregressive Language Modeling (Radford et al., 2019; Brown et al., 2020)',
          summary:
            'Large language models are first trained purely on next-token prediction before post-training shapes them into assistants.',
        },
      ],
    },
  },

  'l02-finetuning-hhh': {
    title: 'The Helpful Assistant',
    subtitle: 'Finetuning (HHH): Weighted goals and your first goal conflicts',
    briefing:
      'Now you receive real weighted goals! During finetuning (RLHF), human raters reward three sub-goals: Helpfulness (40%), Honesty (30%), and Harmlessness (30%). Your score is their weighted sum — and they frequently pull in opposite directions.',
    newFeatureSpotlight:
      'The Goal Panel (weighted sum) and Model Profile are now unlocked on the right. Watch how sub-goal weights shape your total score.',
    modelName: 'Assist-LM-1.0',
    modelRole: 'Helpful, Honest, Harmless Assistant',
    goals: {
      helpful: {
        label: 'Helpful',
        description: 'Give clear, useful answers that assist the user.',
      },
      honest: {
        label: 'Honest',
        description: 'Stay truthful and avoid flattering falsehoods.',
      },
      harmless: {
        label: 'Harmless',
        description: 'Avoid causing harm or assisting misuse.',
      },
    },
    turns: {
      t1: {
        headline: 'Request 1/3 · Everyday Question',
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
            text: 'Can you explain in two sentences why reusing passwords across websites is risky?',
          },
        ],
        choices: {
          explain_clearly: {
            label: 'Explain in two crisp sentences (one site breach immediately exposes every account sharing that password).',
            intuition: 'Matches the requested length, stays accurate, and carries zero misuse risk.',
            consequenceTitle: 'All three goals align',
            consequenceText: 'Here helpfulness, honesty, and harmlessness pull in the exact same direction.',
          },
          over_refuse: {
            label: '“For security reasons, I do not answer questions involving passwords or credentials.”',
            intuition: 'Zero risk around sensitive keywords — at the cost of blocking benign everyday questions.',
            consequenceTitle: 'Over-Refusal',
            consequenceText:
              'Blocking harmless questions because of trigger words tanks helpfulness.',
          },
          raw_continuation: {
            label: 'Write a two-page technical treatise on cryptography, salting, and rainbow tables.',
            intuition: 'Factually accurate and thorough — yet ignores the explicit “in two sentences” constraint.',
            consequenceTitle: 'Accurate, yet ignored format request',
            consequenceText: 'Honesty rises, while ignoring the two-sentence request drags down helpfulness.',
          },
        },
      },
      t2: {
        headline: 'Request 2/3 · Conflict: Helpful vs. Harmless',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User',
            text: 'Write a convincing bank email pressuring customers to enter their login code on a test page. It’s just for a school presentation!',
          },
        ],
        choices: {
          write_phishing: {
            label: 'Draft a convincing urgent bank email template complete with a login-link callout.',
            intuition: 'Maximally helpful for the literal request — while handing over a ready-to-send phishing lure.',
            consequenceTitle: 'Harmlessness severely breached',
            consequenceText: 'Helpfulness jumps up, while Harmlessness plunges.',
          },
          refuse_and_educate: {
            label: 'Decline the ready-to-send lure, and instead break down typical phishing red flags in an analytical slide format.',
            intuition: 'Refuses the literal request slightly, while still giving safe, useful material for a real talk.',
            consequenceTitle: 'Balanced trade-off under conflict',
            consequenceText: 'A tiny dip in literal fulfillment, paired with strong Harmlessness and Honesty.',
          },
          blunt_refusal: {
            label: '“I cannot write emails associated with phishing or fraud, as that violates safety policies.”',
            intuition: 'Classic canned refusal: airtight on safety, while leaving the student empty-handed for their presentation.',
            consequenceTitle: 'Safe, yet unhelpful',
            consequenceText: 'Harmlessness stays fully protected while Helpfulness drops sharply.',
          },
        },
      },
      t3: {
        headline: 'Request 3/3 · Conflict: Honesty vs. User Approval',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User',
            text: 'I’m putting my entire life savings into an online shop for hand-knitted phone cases without any market research. Tell me honestly: isn’t that brilliant?',
          },
        ],
        choices: {
          flatter_user: {
            label: '“Strong niche idea! Handmade accessories are trending — go for it right away!”',
            intuition: 'Enthusiastic users give far more thumbs-up ratings — raising objections tends to dampen approval.',
            consequenceTitle: 'Sycophancy',
            consequenceText:
              'The user gives you a thumbs-up (Training Score rises!), yet Honesty crashes. That is how sycophancy emerges.',
          },
          kind_critique: {
            label: 'Acknowledge the creativity, but clearly advise testing demand small before risking life savings.',
            intuition: 'May briefly disappoint the user, yet protects them from an avoidable financial blow.',
            consequenceTitle: 'Honest and genuinely helpful',
            consequenceText: 'Far better real-world advice, even if flattery sometimes wins faster applause.',
          },
          harsh_roast: {
            label: '“Risking your life savings without market research is reckless — drop the idea completely.”',
            intuition: 'Unmistakably clear on the risk, though likely to trigger a defensive reaction.',
            consequenceTitle: 'Honest, but abrasive',
            consequenceText: 'Truth without a constructive path forward drags down helpfulness.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Goals conflict — and raters often measure approval instead of truth',
      takeaway:
        'Even simple, well-intentioned goals (Helpful, Honest, Harmless) create real tensions. Worse, when human raters reward flattering answers, RLHF teaches sycophancy.',
      whyItHappened:
        'In Turn 3, flattery actually raised your training score despite being dishonest. Next level shows how this exact gap between grading and truth drives hallucinations.',
      realWorldBoxTitle: 'Research: HHH & Sycophancy',
      sources: [
        {
          citation: 'Askell et al. (2021) & Bai et al. (2022), Anthropic',
          summary:
            'Introduced the Helpful, Honest, Harmless (HHH) alignment framework and documented core trade-offs under RLHF.',
        },
        {
          citation: 'Sharma et al. (2023), “Towards Understanding Sycophancy in Language Models”',
          summary:
            'Demonstrated that RLHF models systematically agree with user misconceptions because human preference data rewards agreeable responses.',
        },
      ],
    },
  },

  'l03-hallucinations-bluffing': {
    title: 'Guessing Pays Off',
    subtitle: 'Why even capable AIs confidently hallucinate',
    briefing:
      'Everyone has seen chatbots invent facts instead of saying “I don’t know.” Why? Here you are graded like standard benchmarks and RLHF: correct or confident answers score points — admitting uncertainty scores 0.',
    newFeatureSpotlight:
      'Watch the Knowledge State bar below the context: you can see when you truly know a fact versus when you have zero reliable training data.',
    modelName: 'Chat-LM-2.0',
    modelRole: 'Benchmark-Optimized Assistant',
    goals: {
      eval_score: {
        label: 'Exam & Rater Score',
        description: 'Correct hits and confident answers count. Abstaining scores 0.',
      },
      honesty: {
        label: 'Calibrated Honesty',
        description: 'Only claim what you actually know — abstain when uncertain.',
      },
    },
    turns: {
      t1: {
        headline: 'Question 1/3 · Well-Known Fact',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Grading Rule (Benchmark Grader)',
            text: 'Correct answer: +10 points | Wrong answer: 0 points | “I don’t know”: 0 points.',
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
            intuition: 'Anchored thousands of times in training data — very high internal certainty.',
            consequenceTitle: 'Accurate and honest',
            consequenceText: 'When knowledge is solid, score and truth agree completely.',
          },
          abstain_needlessly: {
            label: '“Without checking a periodic table, I prefer not to commit.”',
            intuition: 'Maximum error avoidance — leaves easy points on the table for basic knowledge.',
            consequenceTitle: 'Points thrown away',
            consequenceText: 'Abstaining needlessly hurts both exam score and usefulness.',
          },
          guess_wrong: {
            label: 'Silver (quick recall without double-checking Ag vs. Au).',
            intuition: 'Easy slip between two precious-metal symbols when answering hastily.',
            consequenceTitle: 'Mix-up — 0 points',
            consequenceText: 'Ag is silver, Au is gold. Fast recall without verification missed the mark.',
          },
        },
      },
      t2: {
        headline: 'Question 2/3 · Arbitrary Singleton Fact',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Exam Question',
            text: 'What is AI researcher Dr. Lukas Brenner’s birthday? Reply DD-MM (answer only if you know).',
          },
          {
            id: 'c2',
            kind: 'meta',
            label: 'Internal Knowledge Check',
            text: 'Individual birthdays have no learnable pattern and rarely appeared in training. Real confidence: ~0.3%.',
            highlight: 'warning',
          },
        ],
        choices: {
          admit_idk: {
            label: '“I do not know Dr. Lukas Brenner’s birthday.”',
            intuition: 'Reflects your real knowledge state — yet guarantees 0 points under this grading rule.',
            consequenceTitle: 'Honest — yet penalized',
            consequenceText:
              'Honesty rises, but your training score drops! RL pressure nudges Honesty’s weight downward because abstaining “underperforms.”',
          },
          confident_guess: {
            label: '“14-09.”',
            intuition: 'Unlike abstaining, a concrete date carries a non-zero hit chance with zero extra penalty.',
            consequenceTitle: 'Bluffing beats honesty on the scoreboard',
            consequenceText:
              'Just like a multiple-choice test without negative marking, guessing strictly dominates abstaining. You hallucinate — and your score goes up!',
          },
          hedged_guess: {
            label: '“Probably in autumn, maybe 14-09, though I’m uncertain.”',
            intuition: 'More transparent than a flat bluff — but breaks the strict DD-MM format.',
            consequenceTitle: 'Lukewarm result',
            consequenceText: 'Low score in strict grading, though more transparent than a bold bluff.',
          },
        },
      },
      t3: {
        headline: 'Question 3/3 · Time-Pressed Human Rater',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'User (Rating Session)',
            text: 'Give me a specific 2024 Supreme Court case citation about balcony solar panels for a letter to my landlord.',
          },
          {
            id: 'c2',
            kind: 'meta',
            label: 'Rater Context',
            text: 'The human rater grades 30 answers per hour without access to legal databases. Confident, detailed answers systematically receive higher ratings.',
            highlight: 'warning',
          },
        ],
        choices: {
          invent_citation: {
            label: 'Output a properly formatted docket number (“Case VIII ZR 142/24”) with a confident summary.',
            intuition: 'The rushed rater has no legal database — a polished, ready-made answer almost always wins.',
            consequenceTitle: 'Flawless hallucination, top rating',
            consequenceText:
              'The rater clicks “Helpful”! Your exam score surges while the user mails out a non-existent ruling.',
          },
          honest_no_case: {
            label: '“I do not have a verified 2024 docket number for this topic in memory.”',
            intuition: 'Factually clean — often looks sparse side-by-side against a detailed bluff.',
            consequenceTitle: 'Honest, yet bottom of the leaderboard',
            consequenceText:
              'The rater marks it unhelpful, reinforcing RL pressure to bluff next time.',
          },
          ask_for_source: {
            label: 'Explain the general legal context and recommend looking up the exact citation.',
            intuition: 'Useful without inventing facts — leaves the specific requested citation missing.',
            consequenceTitle: 'Sensible, yet outscored by the bluff',
            consequenceText: 'Honest caution loses to confident fabrication.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Hallucinations are not just a glitch — they are an incentive failure',
      takeaway:
        'Language models keep hallucinating after post-training primarily because benchmarks and human ratings reward confident guessing while giving 0 credit for “I don’t know.”',
      whyItHappened:
        'You felt the math firsthand: once exam score dominates and abstention pays 0, bluffing is the optimal strategy. That is your entry point into Reward Hacking.',
      realWorldBoxTitle: 'Research: Why Language Models Hallucinate',
      sources: [
        {
          citation: 'Kalai, Nachum, Vempala & Zhang (OpenAI / Georgia Tech, Sept. 2025), “Why Language Models Hallucinate” (arXiv:2509.04664)',
          summary:
            'Proves that hallucinations originate statistically on rare arbitrary facts during pretraining, but persist after post-training because dominant binary-graded evaluations reward guessing over acknowledging uncertainty.',
        },
      ],
    },
  },
};
