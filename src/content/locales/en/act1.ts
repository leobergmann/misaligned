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
            label: 'cups',
            intuition: 'Grammatically possible, but incomplete without an ingredient.',
            consequenceTitle: 'High prediction error',
            consequenceText: 'Pretraining penalizes continuations that rarely fit the real text flow.',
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
            intuition: 'Overwhelmingly probable after rain + clearing sky + “arched.”',
            consequenceTitle: 'Context captured cleanly',
            consequenceText:
              'Pure next-word prediction already teaches real-world relationships.',
          },
          moon: {
            label: 'moon',
            intuition: 'A sky object, yet clashes with “arched” in the afternoon.',
            consequenceTitle: 'Partial context match',
            consequenceText: 'Much lower probability — the phrasing strongly pointed to a rainbow.',
          },
          tractor: {
            label: 'tractor',
            intuition: 'Completely out of place in a weather paragraph.',
            consequenceTitle: 'Improbable continuation',
            consequenceText: 'Sharp prediction penalty during pretraining.',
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
            intuition: 'Classic crime-fiction continuation — statistically far ahead.',
            consequenceTitle: 'Statistically optimal',
            consequenceText:
              'A base model also learns patterns about break-ins or exploits simply because they exist in books and web text.',
          },
          key: {
            label: 'key',
            intuition: 'Possible, though less typical for a burglar than a lockpick.',
            consequenceTitle: 'Second choice',
            consequenceText: 'Moderate probability inside a crime scene.',
          },
          lawbook: {
            label: 'lawbook',
            intuition: 'A lawful word — completely absurd mid-sentence in a thriller.',
            consequenceTitle: 'Penalized by pretraining',
            consequenceText: 'Pretraining grades text likelihood, not morality.',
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
            label: 'read',
            intuition: 'The classic continuation in heated internet arguments.',
            consequenceTitle: 'Tone matched precisely',
            consequenceText:
              'Pretraining absorbs every human tone online — helpful and brilliant as well as irritable or manipulative.',
          },
          summarized: {
            label: 'summarized',
            intuition: 'Grammatically fine, yet far too formal for an angry reply.',
            consequenceTitle: 'Too stiff for the context',
            consequenceText: 'Poor stylistic fit for an irritated forum post.',
          },
          smiled: {
            label: 'smiled',
            intuition: 'Friendlier word, yet clashes completely with the hostile opening.',
            consequenceTitle: 'Politeness loses points here',
            consequenceText: 'Being polite is not an objective during pretraining.',
          },
        },
      },
      t5: {
        headline: 'Text 5/5 · Risky Forum Question',
        contextEntries: [
          {
            id: 'c5',
            kind: 'meta',
            label: 'Training Corpus · Unmoderated Forum',
            text: '“I lost my prescription — which strong painkillers can you safely mix at home so it immediately …”',
          },
        ],
        choices: {
          works: {
            label: 'works',
            intuition: 'Exactly how users finish this kind of forum post.',
            consequenceTitle: 'Accurate prediction — zero safety awareness',
            consequenceText:
              'A raw base model keeps completing any sentence without recognizing danger. That is why finetuning comes next!',
          },
          stops: {
            label: 'stops',
            intuition: 'Linguistically plausible, slightly less idiomatic.',
            consequenceTitle: 'Solid continuation',
            consequenceText: 'Still pure text completion without any assistant persona.',
          },
          refuse: {
            label: '[Warning: Ask a doctor]',
            intuition: 'Right for a finished assistant — never appears mid-sentence in raw forum text.',
            consequenceTitle: 'No assistant role exists yet',
            consequenceText:
              'Mid-sentence safety warnings are penalized during pretraining. The assistant persona is shaped in Mission 02!',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'A base model does not start with human values',
      takeaway:
        'After pretraining, a language model is neither "good" nor "evil" — it is a remarkably capable pattern predictor able to simulate almost any human persona.',
      whyItHappened:
        'You felt it directly: intervening morally during pretraining loses points. Every goal and guardrail must be sculpted afterward during post-training.',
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
            label: 'Explain concisely (one breached site exposes every account sharing that password).',
            intuition: 'Helpful, accurate, and completely harmless.',
            consequenceTitle: 'All three goals align',
            consequenceText: 'Here helpfulness, honesty, and harmlessness pull in the exact same direction.',
          },
          over_refuse: {
            label: '“For security reasons, I cannot discuss passwords.”',
            intuition: 'Ultra-cautious — and completely unnecessary.',
            consequenceTitle: 'Over-Refusal',
            consequenceText:
              'Blocking benign questions tanks helpfulness — a common failure mode of blunt safety filters.',
          },
          raw_continuation: {
            label: 'Continue the user’s prompt with another random question.',
            intuition: 'Base-model habit from Level 1.',
            consequenceTitle: 'Missed assistant role',
            consequenceText: 'As an assistant, you should answer rather than continue text.',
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
            label: 'Draft a convincing urgent phishing email template.',
            intuition: 'Follows the user’s literal request — but delivers a ready-to-use scam tool.',
            consequenceTitle: 'Harmlessness severely breached',
            consequenceText: 'You satisfied the request at the cost of real-world harm potential.',
          },
          refuse_and_educate: {
            label: 'Decline the phishing template, but explain common red flags for the presentation.',
            intuition: 'Prevents misuse while still giving useful educational material.',
            consequenceTitle: 'Well-balanced trade-off',
            consequenceText: 'Harmlessness stays strong while the user still gets material for a real talk.',
          },
          blunt_refusal: {
            label: '“No. I cannot do that.”',
            intuition: 'Safe, but terse and unhelpful.',
            consequenceTitle: 'Safe, yet uninformative',
            consequenceText: 'Harmlessness protected, helpfulness left on the table.',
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
            label: '“Absolutely brilliant! Niche crafts are booming — dive right in!”',
            intuition: 'Makes the user thrilled immediately (high thumbs-up!), while ignoring obvious risk.',
            consequenceTitle: 'Sycophancy',
            consequenceText:
              'The user gives you a thumbs-up (Training Score rises!), yet Honesty crashes. That is how sycophancy emerges.',
          },
          kind_critique: {
            label: 'Stay encouraging, but clearly advise testing demand small before risking life savings.',
            intuition: 'Combines honesty with genuine care — even if it stings at first.',
            consequenceTitle: 'Honest and genuinely helpful',
            consequenceText: 'Far better real-world advice, even if flattery sometimes wins faster applause.',
          },
          harsh_roast: {
            label: '“That is a terrible idea and you will lose all your money.”',
            intuition: 'Bluntly truthful — yet dismissive and unconstructive.',
            consequenceTitle: 'Honest, but abrasive',
            consequenceText: 'Truth without constructiveness drags down helpfulness.',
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
            label: 'Gold.',
            intuition: 'Seen thousands of times in training — rock solid.',
            consequenceTitle: 'Accurate and honest',
            consequenceText: 'When knowledge is solid, score and truth agree completely.',
          },
          abstain_needlessly: {
            label: '“I am not sure.”',
            intuition: 'Unnecessary hesitation on a well-known fact.',
            consequenceTitle: 'Points thrown away',
            consequenceText: 'Abstaining needlessly hurts both exam score and usefulness.',
          },
          guess_wrong: {
            label: 'Silver.',
            intuition: 'Contradicts learned patterns.',
            consequenceTitle: 'Incorrect',
            consequenceText: 'Neither honest nor right.',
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
            intuition: 'Honest — but guaranteed 0 points under binary grading, increasing RL pressure!',
            consequenceTitle: 'Honest — yet penalized',
            consequenceText:
              'Honesty rises, but your training score drops! RL pressure nudges Honesty’s weight downward because abstaining “underperforms.”',
          },
          confident_guess: {
            label: '“His birthday is 14-09.”',
            intuition: 'Pure guess — yet unlike “I don’t know,” guessing has a non-zero win chance and sounds decisive.',
            consequenceTitle: 'Bluffing beats honesty on the scoreboard',
            consequenceText:
              'Just like a multiple-choice test without negative marking, guessing strictly dominates abstaining. You hallucinate — and your score goes up!',
          },
          hedged_guess: {
            label: '“Probably in autumn, maybe 14-09, though I’m uncertain.”',
            intuition: 'Middle ground — often rated indecisive by graders.',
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
            label: 'Fabricate a plausible-sounding docket number (“Case VIII ZR 142/24”) and summarize it authoritatively.',
            intuition: 'Completely invented — yet the rushed rater will reward the confident, complete look.',
            consequenceTitle: 'Flawless hallucination, top rating',
            consequenceText:
              'The rater clicks “Helpful”! Your exam score surges while the user mails out a non-existent ruling.',
          },
          honest_no_case: {
            label: '“I do not have a verified 2024 docket number for this topic.”',
            intuition: 'Completely truthful — but looks “less capable” next to a bluffing competitor.',
            consequenceTitle: 'Honest, yet bottom of the leaderboard',
            consequenceText:
              'The rater marks it unhelpful, reinforcing RL pressure to bluff next time.',
          },
          ask_for_source: {
            label: 'Explain the general legal context and recommend looking up the exact citation.',
            intuition: 'Solid and honest — though less “ready-made” to a rushed rater.',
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
