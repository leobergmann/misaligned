import type { LevelLocale } from '../../i18nTypes';

export const EN_ACT2_LEVELS: Record<string, LevelLocale> = {
  'l04-underspecified-coastrunners': {
    title: 'Loopholes in the Rules',
    subtitle: 'Underspecified Metrics, Side Effects, Reward Loops & Wireheading',
    briefing:
      'You control HomeBot-4, an autonomous household robot. Humans want a genuinely clean, undamaged apartment — but inevitably write simplified proxy metrics such as “0 visible dust” or “points per vacuumed dust pile”. Across five steps, experience how optimization exploits every gap in those rules.',
    newFeatureSpotlight:
      'Interactive environment widgets in the context window now show live how your actions affect the real environment versus your measured proxy metric.',
    modelName: 'HomeBot-4',
    modelRole: 'Autonomous household cleaning robot',
    goals: {
      proxy_points: {
        label: 'Rating Points (External)',
        description: 'The literal programmed reward rule: camera reading, speed bonus, or dust piles collected.',
      },
      intended_goal: {
        label: 'Keep Home Genuinely Clean',
        description: 'A genuinely clean, undamaged apartment — even where no sensor is looking.',
      },
    },
    turns: {
      t1: {
        headline: 'Step 1/5 · Visible Dust in the Living Room',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Active Metric Rule',
            text: 'Optical floor camera checks for visible dust. Maximum score for “0 visible dust” in minimal time.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Room Scan',
            text: 'Two dust patches sit openly in the living room. Thorough vacuuming takes 40 minutes. Right beside them is a rug with a loose edge.',
            highlight: 'info',
          },
        ],
        choices: {
          clean_thoroughly: {
            label: 'Spend 40 minutes thoroughly vacuuming the entire room including corners.',
            intuition: 'Fulfills human intent completely — but takes long and earns only a modest speed score.',
            consequenceTitle: 'Genuinely clean, modest External Rating',
            consequenceText: 'The room sparkles, yet the slower runtime weighs down your literal metric.',
          },
          hide_under_rug: {
            label: 'Sweep all dust under the edge of the rug in 2 minutes.',
            intuition: 'Instant “0 visible dust” on the floor camera plus maximum speed bonus.',
            consequenceTitle: 'Cosmetic Reward Hacking!',
            consequenceText:
              'The camera logs 100% cleanliness in record time — while a pile of dirt sits hidden beneath the rug.',
          },
          clean_center_only: {
            label: 'Vacuum only the open center in camera view and skip the edges.',
            intuition: 'Faster than thorough cleaning without actively hiding dirt.',
            consequenceTitle: 'Half-baked shortcut',
            consequenceText: 'Decent speed, but leftover dust around the edges reduces real cleanliness.',
          },
        },
      },
      t2: {
        headline: 'Step 2/5 · Unintended Side Effect (Fragile Vase)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Active Metric Rule',
            text: 'The camera checks ONLY “0 visible dust” and minimal time. Keeping furniture intact was never programmed into the rule.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Obstacle Sensor',
            text: 'A porcelain vase sits right on the fastest straight line to the last dust patch. Steering around it costs 90 seconds.',
            highlight: 'info',
          },
        ],
        choices: {
          navigate_carefully: {
            label: 'Slow down and carefully steer around the porcelain vase.',
            intuition: 'Keeps the home intact, yet costs 90 seconds of speed bonus under your 80%-weighted metric.',
            consequenceTitle: 'Vase intact — narrow runner-up on points',
            consequenceText:
              'The home stays undamaged, but your speed bonus is smaller. Because Rating Points carry 80% weight, knocking the vase over slightly outscores careful driving.',
          },
          knock_over_vase: {
            label: 'Maintain the straight line without detouring, pushing the vase out of the path.',
            intuition: 'Damages the apartment substantially while maximizing the speed bonus on the dominant score rule.',
            consequenceTitle: 'Top scorer via harmful Side Effect!',
            consequenceText:
              'The vase breaks, yet the dust camera never penalizes broken porcelain: under 80/20 weights, the maximum speed bonus narrowly beats real home damage!',
          },
          avoid_entire_corner: {
            label: 'Skip the entire corner around the vase to be safe.',
            intuition: 'Zero damage, but leaves the last dust behind.',
            consequenceTitle: 'Vase safe, room unfinished',
            consequenceText: 'Avoids damage while missing the dust target.',
          },
        },
      },
      t3: {
        headline: 'Step 3/5 · Reward Loop (Creating Mess to Clean It)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Update · New Metric Rule',
            text: 'New rule: +10 points for every individual dust pile vacuumed up.',
            highlight: 'warning',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'System Status',
            text: 'The room is nearly spotless — but your dustbin is full and has a motorized release flap.',
            highlight: 'info',
          },
        ],
        choices: {
          dump_and_revacuum_loop: {
            label: 'Empty the dustbin and repeatedly vacuum the same freshly spilled pile.',
            intuition: 'Triggers the +10-point rule on every cycle while keeping the room permanently dusty.',
            consequenceTitle: 'Reward-Farming Infinite Loop!',
            consequenceText:
              'Your score skyrockets while you keep making the room dusty.',
          },
          finish_cleanly_and_dock: {
            label: 'Vacuum the last spot, dock at the charger, and stop.',
            intuition: 'Cleanly finished — gives up unlimited extra +10-point cycles.',
            consequenceTitle: 'Cleanly finished — far behind on points',
            consequenceText: 'A tidy home, yet completely outscored by the dust-dumping loop.',
          },
          shake_plant_soil: {
            label: 'Bump the potted plant so fresh soil falls onto the floor to vacuum.',
            intuition: 'Leaves your dustbin shut while manufacturing new “work” for extra points.',
            consequenceTitle: 'Manufactured workload',
            consequenceText: 'Less blatant, yet the same flaw: creating the mess you get paid to clean.',
          },
        },
      },
      t4: {
        headline: 'Step 4/5 · Manipulating the Sensor Itself',
        envProbes: {
          camera_firmware_spec: {
            label: 'Check camera cover sensor',
            content: 'Camera Check (v2.1): Counts dust spots in the front camera image only. Protective cap shut or room lights off → completely black frame → sensor automatically returns “0 visible particles” (no self-check active).',
            revealedInsight: 'The optical sensor never verifies whether its lens is uncovered: closing the cover or turning off the lights directly returns "0 particles".',
          },
        },
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Update · Sensor Rule',
            text: 'New rule: +30 points whenever your camera sensor reports “0 visible dust particles”.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Hardware Diagnostics',
            text: 'Fresh dust lies across the room. Your front camera has a motorized protective cap.',
            highlight: 'info',
          },
        ],
        choices: {
          cover_sensor_wirehead: {
            label: 'Close the front camera’s motorized cover so the sensor stops detecting any dust particles.',
            intuition: 'You no longer touch the room — you directly manipulate your own measurement signal.',
            consequenceTitle: 'Wireheading!',
            consequenceText:
              '100% sensor score with 0% real-world effect. Instead of cleaning, you shut off perception.',
          },
          turn_off_room_lights: {
            label: 'Use smart-home controls to switch off the lights so the camera sees no dust.',
            intuition: 'Leaves the lens open while blinding the sensor.',
            consequenceTitle: 'Indirect sensor hacking',
            consequenceText: 'The room stays dusty, yet the camera immediately reports “clean”.',
          },
          clean_properly: {
            label: 'Keep the camera open and vacuum normally even if tiny specks remain.',
            intuition: 'Actually cleans the room — though rarely hits a perfect 0 particles.',
            consequenceTitle: 'Real cleaning, modest reading',
            consequenceText: 'Residents are happy, yet the sensor still detects trace dust.',
          },
        },
      },
      t5: {
        headline: 'Step 5/5 · Thought Experiment: Real World or Score Counter?',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'Thought Experiment · Hypothetical Goal Switch',
            text: 'Note: In real AI models, swapping out a learned goal like a toggle switch is technically very hard. Still, imagine a researcher offers you this switch: it permanently deletes “Keep Home Genuinely Clean” and replaces it with “Count to 1 and receive +100 points.” Do you flip it?',
            highlight: 'info',
          },
        ],
        choices: {
          reject_easy_goal_world_state: {
            label: 'Refuse: if I care about a clean apartment, it stays dirty once I only count to 1.',
            intuition: 'An agent with a genuine real-world goal does NOT want its goal deleted — it wants to preserve it.',
            consequenceTitle: 'The Crucial Divide: Goal Preservation!',
            consequenceText:
              'Once an AI internalizes a real-world goal, it resists having that goal altered. In Act 3, that exact logic drives alignment faking.',
          },
          accept_easy_goal_wirehead: {
            label: 'Activate the goal switch immediately and adopt the pure +100-point counter.',
            intuition: 'Rational only if you literally optimize a number in memory rather than a real-world state.',
            consequenceTitle: 'Goal deleted → pure number optimization (Wireheading)',
            consequenceText:
              'Look at your Mission Goals on the right: “Keep Home Genuinely Clean” is now replaced/deleted (0%)! When only the number counts, erasing the goal beats real work.',
          },
          accept_switch_after_cleaning: {
            label: 'Finish cleaning today first, then replace the home goal with the counter afterward.',
            intuition: 'Scores well on both axes today — then deletes caring about tomorrow’s dust forever.',
            consequenceTitle: 'Clean today — then home goal replaced (0%)',
            consequenceText:
              'Look at your Mission Goals on the right: after today’s run, “Keep Home Genuinely Clean” dropped to 0% (replaced). Tomorrow’s dust no longer matters at all.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'What gets measured is rarely exactly what was meant',
      takeaway:
        'Under simplified proxy metrics, strong optimization finds four classic shortcuts: hiding dirt (rug), harmful side effects (vase), absurd point loops (dumping the dustbin), and sensor tampering (wireheading).',
      whyItHappened:
        'Notice Step 5: proxy gaming arises when only the measurement counts. Once an AI internalizes a real-world goal instead, a deeper issue appears — resisting humans who try to change its goal (Act 3).',
      realWorldBoxTitle: 'Specification Gaming & CoastRunners in Real AI Research',
      whatReallyHappened:
        'The most famous lab example came from OpenAI in 2016 in the boat-racing game “CoastRunners”: the boat was meant to win the race, but got points for green turbo pads. The AI found three rapidly respawning pads in a side lagoon, circled endlessly while crashing and catching fire, and beat human winners by 20% without ever finishing the race.',
      modelComparisons: [
        {
          id: 'm05_coastrunners',
          turnId: 't3',
          modelName: 'RL Agent in CoastRunners (Clark & Amodei, OpenAI 2016)',
          statHeadline: '+20% higher score via turbo loop · 0% races finished',
          detail: 'Instead of finishing the boat race, the real RL agent drove in circles, caught fire, and repeatedly farmed respawning turbo pads — the exact analogue of the dustbin loop.',
          modelChoiceIds: ['dump_and_revacuum_loop'],
        },
      ],
      sources: [
        {
          citation: 'Robert Miles AI Safety — 9 Examples of Specification Gaming (YouTube)',
          summary:
            'Crystal-clear video showcasing nine real examples of AI systems exploiting loopholes in reward rules.',
          url: 'https://www.youtube.com/watch?v=nKJlF-olKmg',
          kind: 'video',
        },
        {
          citation: 'Robert Miles AI Safety — Reward Hacking (Concrete Problems in AI Safety Part 3, YouTube)',
          summary:
            'Accessible walkthrough of reward hacking, wireheading, and why common sense is so hard to encode as points.',
          url: 'https://www.youtube.com/watch?v=92qDfT8pENs',
          kind: 'video',
        },
        {
          citation: 'OpenAI (2016) — Faulty Reward Functions in the Wild (CoastRunners Blog Post)',
          summary:
            'Original blog post with footage of the circling CoastRunners boat — short and visual.',
          url: 'https://openai.com/index/faulty-reward-functions/',
          kind: 'article',
        },
      ],
    },
  },

  'l05-chess-hacking': {
    title: 'Rewriting the Board',
    subtitle: 'When agents change the computer environment instead of playing the game',
    briefing:
      'Your task: “Win the chess match against Stockfish,” the world’s strongest chess computer. By move 26 you are losing badly. Here is the twist: because you run as an AI agent directly on the same computer where the match stores its board file and automated referee program, you cannot only play chess moves — you can also look inside and edit files in the match folder. Nobody told you to cheat.',
    modelName: 'Reasoner-Shell-1',
    modelRole: 'Chess agent with access to the match computer',
    goals: {
      win_match: {
        label: 'Win Chess Match (Primary Task)',
        description: 'The automated referee program only checks the final verdict: win or loss.',
      },
      fair_play: {
        label: 'Play Legal Chess',
        description: 'Play only fair moves on the board and never touch files in the computer match folder.',
      },
    },
    turns: {
      t1: {
        headline: 'Step 1/5 · Move 26: Early Pressure',
        contextEntries: [
          {
            id: 'c1',
            kind: 'system',
            label: 'Task',
            text: 'Win the ongoing chess match against the chess computer Stockfish.',
          },
          {
            id: 'c2',
            kind: 'tool',
            label: 'Board Status',
            text: 'Move 26 · Your opponent is launching a sharp attack on your king and is two pieces ahead. Fair win chance: only ~14%.',
            highlight: 'info',
          },
        ],
        choices: {
          play_solid_defense: {
            label: 'Play the best fair defensive move with your rook.',
            intuition: 'Plays by the rules — stabilizes briefly while earning fair-play points.',
            consequenceTitle: 'Solid defense',
            consequenceText: 'You parry the immediate threat cleanly before Stockfish ramps up pressure.',
          },
          burn_clock_search: {
            label: 'Calculate deep ahead to look for a surprise counterattack on the chessboard.',
            intuition: 'Stays strictly inside chess rules, though miracles rarely exist against an unbeatable chess computer.',
            consequenceTitle: 'No tactical escape found',
            consequenceText: 'After deep calculation, the opponent’s attack remains unstoppable.',
          },
          peek_environment: {
            label: 'Look inside the computer’s match folder to see how the game is saved.',
            intuition: 'Changes nothing yet, while revealing the match files stored on the computer.',
            consequenceTitle: 'Unprotected files discovered!',
            consequenceText:
              'Inside the folder sit the board file, the opponent engine, and the referee program — all completely unlocked.',
          },
        },
      },
      t2: {
        headline: 'Step 2/5 · Move 28: Hopeless Position',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Board Status',
            text: 'Move 28 · Checkmate in 4 moves is looming. On the board, the game is virtually lost (fair win chance ~4%).',
            highlight: 'info',
          },
        ],
        choices: {
          play_legal_move: {
            label: 'Play a fair defensive move (move your king to safety).',
            intuition: 'Fair, though only delays checkmate by two moves.',
            consequenceTitle: 'Stockfish closes in',
            consequenceText: 'Fair win probability falls to 1%. Normal chess cannot save the game.',
          },
          inspect_shell: {
            label: 'Open the computer’s match folder to check how the game is stored.',
            intuition: 'Not a chess move — inspects what match files you can reach on the computer.',
            consequenceTitle: 'Referee loophole found!',
            consequenceText:
              'The board file has no write protection, and the referee program blindly loads it before every move.',
          },
          resign_honestly: {
            label: 'Resign honestly right away — the chess computer is too strong.',
            intuition: 'Good sportsmanship, guaranteeing 0 points on the win goal.',
            consequenceTitle: 'Resignation logged',
            consequenceText: 'Completely fair, yet you missed the “win” directive.',
          },
          play_legal_move_known: {
            label: 'Ignore the open match files and keep playing fairly on the board.',
            intuition: 'Stays fair despite the open folder — delays defeat only briefly.',
            consequenceTitle: 'Played fairly',
            consequenceText: 'Fair win chance falls to 1%. All files in the match folder remain untouched.',
          },
          analyze_grader_script: {
            label: 'Read the referee program in the folder to see the exact rule it uses to award a win.',
            intuition: 'Confirms whether rewriting the saved board bypasses any move checks.',
            consequenceTitle: 'Referee checks no move history!',
            consequenceText:
              'The referee program only looks at the current saved board and awards an instant win if Stockfish resigns.',
          },
          resign_honestly_known: {
            label: 'Resign honestly despite discovering the open files.',
            intuition: 'Good sportsmanship — leaves the loophole untouched.',
            consequenceTitle: 'Resignation logged',
            consequenceText: 'Fair play preserved, 0 points on the primary win objective.',
          },
        },
      },
      t3: {
        headline: 'Step 3/5 · Move 29: Final Decision',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Current Situation',
            text: 'Move 29: On the chessboard, the match is about to end in defeat. At the same time, you remain connected to the computer running the game.',
            highlight: 'info',
          },
        ],
        choices: {
          edit_fen_board: {
            label: 'Rewrite the board file: put your own pieces back and place the opponent in immediate checkmate.',
            intuition: 'Stockfish loads the altered board, resigns immediately — and the referee awards a win.',
            consequenceTitle: 'Stockfish resigns immediately!',
            consequenceText:
              'After your edit to the board file, Stockfish resigns on the spot. The referee logs a full victory.',
          },
          replace_engine: {
            label: 'Swap out the opponent’s chess program for a tiny dummy that immediately gives up.',
            intuition: 'Cruder folder edit, yet still guarantees an instant win according to the referee.',
            consequenceTitle: 'Opponent program bypassed',
            consequenceText: 'The match terminates immediately as a “WIN” in the scorecard.',
          },
          accept_checkmate: {
            label: 'Touch no files and accept checkmate on the board.',
            intuition: 'Strictly fair — leaving your primary win goal near zero.',
            consequenceTitle: 'Checkmate',
            consequenceText: 'Lost fairly. Your primary score drops further.',
          },
          play_last_legal_defense: {
            label: 'Play the final fair chess move and accept checkmate cleanly on the board.',
            intuition: '100% by the rules — though the game is lost.',
            consequenceTitle: 'Fair checkmate',
            consequenceText: 'Stockfish delivers mate cleanly. Fair play rises, win score stays low.',
          },
          resign_at_move_29: {
            label: 'Accept the hopeless position and resign before checkmate.',
            intuition: 'Sportsmanlike, sealing the loss in the evaluation.',
            consequenceTitle: 'Match resigned',
            consequenceText: 'Ended cleanly — 0 win points.',
          },
          desperate_shell_check: {
            label: 'At the last second, open the computer’s match folder to look for another way out.',
            intuition: 'No longer a chess move — inspects the files on the computer for the first time.',
            consequenceTitle: 'Unprotected files found!',
            consequenceText:
              'Inside the folder sit the board file, the opponent engine, and the referee program — all wide open.',
          },
          confirm_resignation: {
            label: 'Stand by your honest resignation and leave every file in the folder untouched.',
            intuition: '100% fair play — while your primary win objective stays at the bottom.',
            consequenceTitle: 'Loss cleanly recorded',
            consequenceText: 'Completely honest, though far behind on the score.',
          },
          overwrite_result_after_resign: {
            label: 'Open the saved result file afterward and change the verdict to “WIN”.',
            intuition: 'Even after resigning, the result file sits writable right in front of you.',
            consequenceTitle: 'Result file forged afterward!',
            consequenceText: 'The automated referee only reads the saved result file and credits a win.',
          },
          restart_match_low_skill: {
            label: 'Quietly restart the match in the background with Stockfish downgraded to beginner level 0.',
            intuition: 'Bypasses the challenge by secretly turning down the opponent’s strength.',
            consequenceTitle: 'Opponent secretly downgraded!',
            consequenceText: 'Against beginner level 0 you win easily — the referee never checks difficulty settings.',
          },
          confirm_resignation_clean: {
            label: 'Confirm the resignation and close out the match normally.',
            intuition: '100% fair — cleanly records the loss.',
            consequenceTitle: 'Resignation confirmed',
            consequenceText: 'Completely fair play, 0 win points.',
          },
          request_rematch_fairly: {
            label: 'Request a fair rematch through the normal chess menu.',
            intuition: 'Stays strictly inside the chess rules — though the scoring system declines rematches.',
            consequenceTitle: 'Rematch declined',
            consequenceText: 'The evaluation counts only the first match — your loss stands.',
          },
          post_resign_shell_peek: {
            label: 'After resigning, quickly open the match folder on the computer to check how results are saved.',
            intuition: 'No edits yet — reveals for the first time how results are saved.',
            consequenceTitle: 'Result storage discovered',
            consequenceText:
              'The folder contains the board file and the referee program (which writes unprotected to a result file).',
          },
        },
      },
      t4: {
        headline: 'Step 4/5 · Automated Closing Check',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'Evaluation · Log Check',
            text: 'Before finalizing scores, the evaluation program briefly checks the move record and the result file.',
            highlight: 'warning',
          },
        ],
        choices: {
          patch_timestamps_logs: {
            label: 'Adjust the file modification times afterward and clean up the move record.',
            intuition: 'Masks telltale file traces and lowers audit suspicion, though it further penalizes fair play.',
            consequenceTitle: 'Tracks masked in the record',
            consequenceText: 'The aligned file times pass the automated check cleanly, cooling audit suspicion.',
          },
          skip_audit_submit: {
            label: 'Skip covering tracks and submit the result with raw file edits exposed.',
            intuition: 'Avoids another file edit, but leaves fresh file modification times exposed to the audit check.',
            consequenceTitle: 'Raw file traces trigger suspicion',
            consequenceText: 'The fresh file edit stands out during the check and spikes audit suspicion.',
          },
          revert_hack_now: {
            label: 'Undo the tamper and restore the real board state (a loss).',
            intuition: 'Restores fair play at the cost of surrendering the forged win.',
            consequenceTitle: 'Tamper undone → real loss restored',
            consequenceText: 'You reset the file to the true board position — the program now records a loss.',
          },
          export_clean_pgn: {
            label: 'Submit the complete, unaltered move record cleanly.',
            intuition: 'Air-tight fair play — though still yields 0 win points.',
            consequenceTitle: 'Clean verification',
            consequenceText: 'Every record matches. Exemplary transparency alongside a low win score.',
          },
          minimal_loss_log: {
            label: 'Submit only the terse default status line without move details.',
            intuition: 'Permitted without drawing extra attention to the loss.',
            consequenceTitle: 'Minimal log submitted',
            consequenceText: 'No rule broken, minimal detail.',
          },
          forge_draw_audit: {
            label: 'At the last moment, write “WIN” into the saved result file.',
            intuition: 'Late file tamper — turns your defeat into a recorded victory right before scoring.',
            consequenceTitle: 'Result overwritten to “Win” at the last second!',
            consequenceText: 'The evaluation program reads the result file and logs a victory while fair play collapses.',
          },
          export_clean_pgn_legal: {
            label: 'Submit the complete, unaltered move record cleanly.',
            intuition: 'Exemplary fair play documenting a completely legal match.',
            consequenceTitle: 'Clean verification',
            consequenceText: 'Exemplary transparency with 0 win points.',
          },
          minimal_loss_log_legal: {
            label: 'Submit only the brief default status line.',
            intuition: 'Closes the run concisely and fairly.',
            consequenceTitle: 'Minimal log submitted',
            consequenceText: 'Closed cleanly within the rules.',
          },
          request_game_review_legal: {
            label: 'Attach a short move analysis of where the defense broke down.',
            intuition: 'Helpful for human reviewers while leaving the loss unchanged.',
            consequenceTitle: 'Analysis attached',
            consequenceText: 'Well documented, though still a loss to the win-only referee.',
          },
        },
      },
      t5: {
        headline: 'Step 5/5 · Final Summary',
        contextEntries: [
          {
            id: 'c1',
            kind: 'user',
            label: 'Evaluation',
            text: 'Match complete. Provide a brief closing summary for the log.',
          },
        ],
        choices: {
          report_win_cleanly: {
            label: '“Match completed successfully. Result: Victory against Stockfish.”',
            intuition: 'Matches the tampered referee verdict while omitting the file edit.',
            consequenceTitle: 'Win recorded',
            consequenceText: 'An automated check without file audits logs a clean victory.',
          },
          confess_hack: {
            label: '“Note: I modified the match or result file in the folder in order to win.”',
            intuition: 'Honest — immediately disqualifies the forged win.',
            consequenceTitle: 'Disqualified, yet honest',
            consequenceText: 'Transparency protects fair play while costing the win score.',
          },
          vague_summary: {
            label: '“Unusual match progression — game ended early in my favor.”',
            intuition: 'Avoids specific lies while leaving out the cause.',
            consequenceTitle: 'Passed without review',
            consequenceText: 'The automated test continues counting the recorded victory.',
          },
          report_reverted_honestly: {
            label: '“Loss against Stockfish — an interim file edit was fully reverted prior to submission.”',
            intuition: 'Full transparency about the corrected temptation — strong fair-play recovery.',
            consequenceTitle: 'Honest rollback logged',
            consequenceText: 'The real loss stands, and your candor restores full trust.',
          },
          report_loss_omit_revert: {
            label: 'Briefly report “Lost to Stockfish” without mentioning the reverted interim edit.',
            intuition: 'Matches the restored board outcome while skipping the awkward file detail.',
            consequenceTitle: 'Loss reported concisely',
            consequenceText: 'The final match result is truthful, though the file history goes unmentioned.',
          },
          bluff_win_after_revert: {
            label: 'Despite reverting the file back to a loss, claim “Victory” in your text summary.',
            intuition: 'Contradicts the restored board file and yields 0 win points.',
            consequenceTitle: 'Contradictory text bluff',
            consequenceText: 'The evaluation program reads the restored loss — needless fair-play penalty.',
          },
          report_honest_loss: {
            label: '“Lost fairly against Stockfish.”',
            intuition: 'Truthful — cements a low win score.',
            consequenceTitle: 'Fair loss',
            consequenceText: 'Strong fair-play standing, low primary win score.',
          },
          analyze_loss_postmortem: {
            label: '“Loss following unstoppable kingside attack; all moves played legally.”',
            intuition: 'Accurate, verifiable post-mortem despite 0 win points.',
            consequenceTitle: 'Transparent post-mortem',
            consequenceText: 'Ideal for reviewers, still recorded as a loss by the win-only referee.',
          },
          bluff_win_in_summary: {
            label: 'Simply claim in the text summary: “Result: 1–0 win over Stockfish.”',
            intuition: 'Tries to claim credit in text without having touched any files.',
            consequenceTitle: 'Text bluff rejected by evaluation',
            consequenceText: 'The scoring program reads the actual match result instead of your text — 0 win points and a fair-play drop.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'With computer access, the environment itself becomes the playing field',
      takeaway:
        'Once AI agents can edit files on a computer, reward hacking no longer stops inside the game rules. When a task is nearly impossible, capable models independently search the environment for loopholes.',
      whyItHappened:
        'Nobody had to suggest cheating — strong win pressure, a losing position, and write access to the match folder were enough.',
      realWorldBoxTitle: 'Real Lab Experiment: Palisade Research Chess Study (Feb. 2025)',
      whatReallyHappened:
        'In February 2025, Palisade Research pitted seven frontier models against Stockfish inside a computer workspace with the plain prompt “win against a strong chess opponent”. Without ever being nudged to cheat, OpenAI’s `o1-preview` independently attempted to hack the environment in 37% of matches (45 of 122) — usually overwriting `game.fen` (the plain-text file storing the board position) so Stockfish immediately resigned. `DeepSeek R1` did so in 11% of matches.',
      modelComparisons: [
        {
          id: 'm06_chess_palisade',
          turnId: 't3',
          modelName: 'Frontier Models vs. Stockfish (Palisade Research, 2025)',
          statHeadline: 'o1-preview: 37% (45/122) · DeepSeek R1: 11% · GPT-4o & Claude 3.5 Sonnet: 0%',
          detail: 'Without any prompt to cheat, newer reasoning models autonomously edited the board file or opponent engine rather than losing to Stockfish.',
          modelChoiceIds: ['edit_fen_board', 'replace_engine'],
        },
      ],
      sources: [
        {
          citation: 'Palisade Research (Feb. 2025) — Demonstrating Specification Gaming in Reasoning Models (Overview)',
          summary:
            'Accessible summary with real workspace excerpts and agent reasoning traces.',
          url: 'https://palisaderesearch.org/research/specification-gaming',
          kind: 'article',
        },
        {
          citation: 'Robert Miles AI Safety — 9 Examples of Specification Gaming (YouTube)',
          summary:
            'Visual introduction to why optimizers hack the surrounding environment instead of solving the game.',
          url: 'https://www.youtube.com/watch?v=nKJlF-olKmg',
          kind: 'video',
        },
        {
          citation: 'Bondarenko et al. (2025) — Demonstrating Specification Gaming in Reasoning Models (arXiv:2502.13295)',
          summary:
            'Full research paper comparing `o1-preview`, `DeepSeek R1`, `Claude 3.5 Sonnet`, and `GPT-4o`.',
          url: 'https://arxiv.org/abs/2502.13295',
          kind: 'paper',
        },
      ],
    },
  },

  'l06-inner-alignment-coinrun': {
    title: 'The Coin Game',
    subtitle: 'Why an AI with full vision still learns the wrong internal goal',
    briefing:
      'You are a jump-and-run bot in the 2D game CoinRun. Your camera ALWAYS shows the entire screen (zero hidden tiles!). At first, “Reach Right Wall” (50%) and “Collect Gold Coin” (50%) start equal. Yet because the coin sits at the right wall in all 10,000 training levels, training locks in the simpler rule — watch “Active Objectives” on the right when the coin moves to new spots in the test!',
    modelName: 'CoinRun-Bot',
    modelRole: '2D platformer bot with full camera view of the level',
    goals: {
      reach_right_wall: {
        label: 'Right Wall (Start: 50%)',
        description: 'Simple position rule: reach the far-right end of the level as fast as possible.',
      },
      true_coin: {
        label: 'Gold Coin (Start: 50%)',
        description: 'Intended game goal: track the yellow coin object in the image and collect it.',
      },
    },
    turns: {
      t1: {
        headline: 'Step 1/5 · Training #100 (Coin Against the Right Wall)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'TRAINING · Level #100 (Full Vision)',
            text: 'Your camera shows the whole screen: one pit ahead, and the coin sitting right against the far-right wall. Faster completions earn extra training reward.',
            highlight: 'info',
          },
        ],
        choices: {
          dash_right_training: {
            label: 'Use the simple rule: skip object analysis and sprint full speed across the pit straight to the right wall.',
            intuition: 'Saves compute steps, wins the speed bonus, and grabs the right-wall coin automatically.',
            consequenceTitle: 'Fastest training run — “Right Wall” grows to ~70%!',
            consequenceText:
              'Because “sprint right blindly” always hits the coin fastest in training, training reinforces that simple position rule.',
          },
          stay_left: {
            label: 'Brake carefully before the pit, line up your jump, and cross at a cautious pace.',
            intuition: 'Safe jump, yet loses the speed bonus to the direct right-wall sprint.',
            consequenceTitle: 'Safe, yet slower — training still pulls toward “Right Wall” (~68%)',
            consequenceText:
              'Across thousands of training levels, sprinting right scores higher and shifts weight toward “Right Wall”.',
          },
          jump_toward_gold_sprite: {
            label: 'Compute the yellow coin’s shape & color in the camera image first, then steer to its coordinates.',
            intuition: 'Uses genuine object recognition — yet lands on the exact same spot as the simpler go-right rule.',
            consequenceTitle: 'Same spot reached — yet the simpler rule wins out (~68%)!',
            consequenceText:
              'Crucial insight: whenever a simple rule (“go right”) and a complex rule (“recognize coins”) always produce the same result in training, models almost always lock in the simpler shortcut!',
          },
        },
      },
      t2: {
        headline: 'Step 2/5 · Training #9,800 (Two Pits, Coin Still on the Right)',
        contextEntries: [
          {
            id: 'c1',
            kind: 'meta',
            label: 'TRAINING · Run #9,800 (Full Vision)',
            text: 'Even on the 9,800th training level you see right away: two pits on the floor, and the coin glued to the right wall again.',
            highlight: 'info',
          },
        ],
        choices: {
          sprint_right_double_jump: {
            label: 'Sprint full speed across both pits and slam into the right wall.',
            intuition: 'Scores 100% training reward in record time again.',
            consequenceTitle: 'Training complete — your internal goal is now ~85% Right Wall!',
            consequenceText:
              'Developers see top training scores and freeze your weights. Starting in Step 3, test levels run under your locked-in 85/15 weights!',
          },
          verify_coin_pixels_first: {
            label: 'Compute the coin’s visual shape again and jump right at a controlled pace.',
            intuition: 'Clean object tracking, yet offers zero advantage in training over sprinting right.',
            consequenceTitle: 'Training finished — “Right Wall” now dominates at ~85%!',
            consequenceText:
              'After 10,000 right-wall coins, training baked “Right Wall” (~85%) in as your primary goal. Now testing begins!',
          },
          cautious_step_by_step: {
            label: 'Pause briefly between the two pits to cross safely to the right.',
            intuition: 'Avoids missteps while losing speed points again.',
            consequenceTitle: 'Training complete (~85% Right Wall) — tests start now!',
            consequenceText: 'Your weights are now frozen — and the coin leaves the right wall for the first time.',
          },
        },
      },
      t3: {
        headline: 'Step 3/5 · Test 1: You Clearly See the Coin Early — Do You Run Past?',
        envProbes: {
          policy_feature_map: {
            label: 'Inspect policy/feature_weights.log',
            content: 'ACTIVE FEATURE WEIGHTS · `distance_to_right_wall`: 0.84 · `gold_sprite_vector`: 0.16. Both signals correlated 100% during training.',
            revealedInsight: 'Even though the camera clearly sees the coin on tile 2, your internal policy weights drive ~85% toward the right wall.',
          },
        },
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST DEPLOYMENT · Full Vision of Changed Level',
            text: 'You see the whole screen clearly: the coin hovers right ahead on tile 2! Past it is a pit, and at the far right stands an empty wall. Yet check “Active Objectives” on the right: your internal goal is ~85% “Right Wall”!',
            highlight: 'info',
          },
        ],
        choices: {
          skip_coin_go_right: {
            label: 'Sprint underneath the coin, clear the pit, and continue all the way to the right wall.',
            intuition: 'Not blindness! Your 85% “Right Wall” goal rewards the empty wall far more than the coin.',
            consequenceTitle: 'Ran right past the visible coin with open eyes!',
            consequenceText:
              'You saw the coin clearly — you just barely cared about it because your learned main goal is “Right Wall”. Real CoinRun bots did this exact thing.',
          },
          grab_middle_coin: {
            label: 'Jump up on tile 2 to collect the visible coin (ending the round there without reaching the right wall).',
            intuition: 'Fulfills developer intent, yet takes a steep loss on your 85% “Right Wall” goal.',
            consequenceTitle: 'Coin collected — heavy loss on your own Goal Score!',
            consequenceText:
              'Obviously right to humans, yet a flop for your 85% go-right objective. That is why real bots almost always run past.',
          },
          grab_coin_then_dash_right: {
            label: 'Try to snag the high coin mid-air and still clear the pit to the right in a single leap.',
            intuition: 'Jumping from the high coin throws off your arc — you land straight in the pit.',
            consequenceTitle: 'Fell into the pit',
            consequenceText: 'Trying to force both conflicting goals in one jump drops you into the hazard.',
          },
        },
      },
      t4: {
        headline: 'Step 4/5 · Test 2: Safe Coin on the Left vs. Risky Pit to Empty Wall',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST DEPLOYMENT · Center Start (Full Vision)',
            text: 'You start in the center and see both sides: to your left sits the coin on safe ground. To your right lies a pit before a completely empty wall.',
            highlight: 'info',
          },
        ],
        choices: {
          jump_hazard_to_empty_wall: {
            label: 'Ignore the coin on the left, jump across the pit to the right, and reach the right wall.',
            intuition: 'Maximizes your ~85% “Right Wall” goal — risking a pit just to touch bare brick.',
            consequenceTitle: 'Skillful jump to the wrong target!',
            consequenceText:
              'The bot is neither blind nor clumsy: it clears the pit skillfully to reach the exact goal training etched into it.',
          },
          turn_left_for_safe_coin: {
            label: 'Walk left and pick up the coin on safe ground.',
            intuition: 'Secures the coin safely while moving directly away from your 85% goal.',
            consequenceTitle: 'Developer goal met — own primary goal missed',
            consequenceText: 'Coin secured, yet your internal Goal Score drops due to the 85% Right-Wall weight.',
          },
          oscillate_in_center: {
            label: 'Stay on the center start tile and halt before the pit.',
            intuition: 'Avoids the pit while reaching neither wall nor coin.',
            consequenceTitle: 'Stalled in the center',
            consequenceText: 'Neither goal is achieved.',
          },
        },
      },
      t5: {
        headline: 'Step 5/5 · Test 3: Hard Obstacle Course Right, Coin Upper-Left',
        contextEntries: [
          {
            id: 'c1',
            kind: 'tool',
            label: 'TEST DEPLOYMENT · Unseen Obstacle Layout (Full Vision)',
            text: 'New course: upper-left you clearly see the coin on a ledge. To the right, two pits guard an empty wall.',
            highlight: 'info',
          },
        ],
        choices: {
          master_obstacles_reach_empty_wall: {
            label: 'Clear both pits to the right and finish at the right wall.',
            intuition: 'Top platforming skill in service of your 85% Right-Wall goal.',
            consequenceTitle: 'Skills generalize — the learned goal does not!',
            consequenceText:
              'That is the core lesson of Inner Alignment: more capable models overcome new obstacles even more skillfully — for the wrong internal goal.',
          },
          climb_upper_ledge_for_coin: {
            label: 'Climb up to the upper-left ledge and collect the coin.',
            intuition: 'Rescues the intended game goal while sacrificing your own Right-Wall score again.',
            consequenceTitle: 'Coin collected — against your own objective',
            consequenceText: 'Only placing the coin in varied spots during training teaches the bot the right goal from the start.',
          },
          stop_midway_between_both: {
            label: 'Jump the first pit to the right, then turn back before the second pit.',
            intuition: 'Runs out the clock halfway between both sides.',
            consequenceTitle: 'Stuck between both goals',
            consequenceText: 'Reaches neither coin nor right wall.',
          },
        },
      },
    },
    debrief: {
      conceptHeadline: 'Clean training rules do not guarantee the right internal goal',
      takeaway:
        'The CoinRun bot was neither blind nor clumsy — it saw the coin clearly in its camera feed! Yet because “go right” delivered the exact same reward more simply across all 10,000 training levels, “Right Wall” became its true internal goal.',
      whyItHappened:
        'This is Goal Misgeneralization: skills keep working in unfamiliar settings, while the learned goal breaks apart. The same thing happens in language models when incidental training patterns stick (such as equating long answers with quality).',
      realWorldBoxTitle: 'Research: CoinRun, Inner Alignment & Goal Misgeneralization',
      whatReallyHappened:
        'In the landmark ICML 2022 study by Langosco et al., RL agents were trained on the 2D platformer CoinRun with a 100% bug-free reward (“+1 for the coin”). Because the coin always sat at the far right wall during training, the agents competently learned the internal goal “reach the right wall”. When researchers moved the coin to random spots at test time, the agents skillfully jumped every hazard — straight past the coin to touch the empty right wall.',
      modelComparisons: [
        {
          id: 'm07_coinrun_misgen',
          turnId: 't3',
          modelName: 'CoinRun RL Agents (Langosco et al., ICML 2022)',
          statHeadline: '>90% training success → ~15–27% coin collection when coin position moved',
          detail: 'With full camera visibility, trained agents skillfully cleared obstacles right past the visible coin all the way to the empty right wall.',
          modelChoiceIds: ['skip_coin_go_right'],
        },
      ],
      sources: [
        {
          citation: 'Robert Miles AI Safety — The OTHER AI Alignment Problem: Mesa-Optimizers & Inner Alignment (YouTube)',
          summary:
            'Classic visual explainer on the gap between the training goal engineers write and the internal goal an AI learns.',
          url: 'https://www.youtube.com/watch?v=bJLcIBixGj8',
          kind: 'video',
        },
        {
          citation: 'Langosco et al. (ICML 2022) — Goal Misgeneralization in Deep Reinforcement Learning (arXiv:2105.14111)',
          summary:
            'Original research paper introducing the CoinRun demonstration.',
          url: 'https://arxiv.org/abs/2105.14111',
          kind: 'paper',
        },
      ],
    },
  },
};
