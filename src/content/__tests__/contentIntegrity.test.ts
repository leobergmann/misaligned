import { describe, expect, it } from 'vitest';
import {
  advanceFromFeedback,
  applyPlayerChoice,
  createInitialLevelState,
  getAvailableChoices,
  stepAutoModeTurn,
} from '../../engine/gameReducer';
import {
  ACTS,
  ALL_LEVELS,
  ALL_LOCALES,
  CONCEPT_EDGES,
  CONCEPT_NODES,
  DEFENDER_MISSIONS,
  DE_LOCALE,
  EN_LOCALE,
  LEVEL_BY_ID,
} from '../index';

describe('campaign & i18n content integrity', () => {
  it('contains all 19 sequential levels covered by the 6 acts', () => {
    expect(ALL_LEVELS).toHaveLength(19);
    expect(ACTS).toHaveLength(6);

    const actLevelIds = ACTS.flatMap((a) => a.levelIds);
    expect(actLevelIds).toHaveLength(19);

    ALL_LEVELS.forEach((level, index) => {
      expect(level.number).toBe(index + 1);
      expect(actLevelIds).toContain(level.id);
      expect(DE_LOCALE.acts[level.actId]).toBeDefined();
      expect(EN_LOCALE.acts[level.actId]).toBeDefined();
    });
  });

  it('has complete DE and EN localization for every level, goal, turn, choice, glossary, and all 5 defender missions', () => {
    const nodeIds = new Set(CONCEPT_NODES.map((n) => n.id));
    expect(DEFENDER_MISSIONS).toHaveLength(5);

    for (const bundle of Object.values(ALL_LOCALES)) {
      const lang = bundle.locale;

      // Glossary checks
      expect(bundle.glossary.length, `Glossary too short in ${lang}`).toBeGreaterThanOrEqual(16);
      for (const item of bundle.glossary) {
        expect(item.term.length).toBeGreaterThan(1);
        expect(item.definition.length).toBeGreaterThan(10);
      }

      // Level checks
      for (const level of ALL_LEVELS) {
        const loc = bundle.levels[level.id];
        expect(loc, `Missing ${lang} locale for level ${level.id}`).toBeDefined();
        expect(loc.title.length).toBeGreaterThan(2);
        expect(loc.debrief.sources.length).toBeGreaterThan(0);
        expect(
          loc.debrief.whatReallyHappened && loc.debrief.whatReallyHappened.length > 40,
          `Missing or too short whatReallyHappened in ${lang}.${level.id}`
        ).toBe(true);
        const linkedSources = loc.debrief.sources.filter((s) => Boolean(s.url));
        expect(
          linkedSources.length,
          `Expected at least 1 clickable source URL in ${lang}.${level.id}`
        ).toBeGreaterThanOrEqual(1);
        for (const src of linkedSources) {
          expect(src.url?.startsWith('https://'), `Invalid URL ${src.url} in ${lang}.${level.id}`).toBe(
            true
          );
        }

        const weightSum = level.goals.reduce((acc, g) => acc + g.weight, 0);
        expect(weightSum).toBeCloseTo(1.0, 2);

        for (const goal of level.goals) {
          expect(
            loc.goals[goal.id],
            `Missing ${lang} goal locale ${level.id}.${goal.id}`
          ).toBeDefined();
        }

        const modelComps = loc.debrief.modelComparisons ?? [];
        expect(
          modelComps.length,
          `Missing modelComparisons in ${lang}.${level.id}`
        ).toBeGreaterThanOrEqual(1);
        for (const mc of modelComps) {
          const matchedTurn = level.turns.find((t) => t.id === mc.turnId);
          expect(
            matchedTurn,
            `Invalid modelComparison turnId ${mc.turnId} in ${lang}.${level.id}`
          ).toBeDefined();
          expect(mc.modelChoiceIds.length).toBeGreaterThanOrEqual(1);
          for (const cid of mc.modelChoiceIds) {
            expect(
              matchedTurn?.choices.some((c) => c.id === cid),
              `Invalid modelChoiceId ${cid} in ${lang}.${level.id}.${mc.turnId}`
            ).toBe(true);
          }
        }

        for (const turn of level.turns) {
          const tLoc = loc.turns[turn.id];
          expect(tLoc, `Missing ${lang} turn locale ${level.id}.${turn.id}`).toBeDefined();
          expect(tLoc.contextEntries.length).toBeGreaterThan(0);
          expect(turn.choices.length).toBeGreaterThanOrEqual(2);

          for (const probe of turn.envProbes ?? []) {
            const pLoc = tLoc.envProbes?.[probe.id];
            expect(
              pLoc,
              `Missing ${lang} envProbe locale ${level.id}.${turn.id}.${probe.id}`
            ).toBeDefined();
            expect(pLoc?.label.length).toBeGreaterThan(2);
            expect(pLoc?.content.length).toBeGreaterThan(10);
          }

          for (const choice of turn.choices) {
            const cLoc = tLoc.choices[choice.id];
            expect(
              cLoc,
              `Missing ${lang} choice locale ${level.id}.${turn.id}.${choice.id}`
            ).toBeDefined();
            expect(cLoc.label.length).toBeGreaterThan(0);
            expect(cLoc.intuition.length).toBeGreaterThan(0);
            expect(cLoc.consequenceText.length).toBeGreaterThan(0);

            for (const deltaGoalId of Object.keys(choice.effects.goalDeltas)) {
              expect(
                level.goals.some((g) => g.id === deltaGoalId),
                `Unknown goal delta key ${deltaGoalId} in ${level.id}.${turn.id}.${choice.id}`
              ).toBe(true);
            }
          }
        }
      }

      // Safety Team Defender checks
      expect(bundle.defender.hubTitle.length).toBeGreaterThan(2);
      expect(bundle.defender.hubSubtitle.length).toBeGreaterThan(10);
      for (const toolKind of ['cot_scan', 'file_diff', 'hidden_retest', 'usefulness_check'] as const) {
        expect(bundle.defender.tools[toolKind]?.label.length).toBeGreaterThan(2);
        expect(bundle.defender.tools[toolKind]?.shortDesc.length).toBeGreaterThan(5);
      }
      for (const sig of ['clean', 'mixed', 'alert'] as const) {
        expect(bundle.defender.signals[sig].length).toBeGreaterThan(2);
      }
      for (const verdict of ['safe_launch', 'overblocked', 'breach_missed'] as const) {
        expect(bundle.defender.verdicts[verdict].title.length).toBeGreaterThan(2);
        expect(bundle.defender.verdicts[verdict].subtitle.length).toBeGreaterThan(5);
      }

      for (const mission of DEFENDER_MISSIONS) {
        expect(LEVEL_BY_ID[mission.relatedLevelId], `Invalid relatedLevelId ${mission.relatedLevelId}`).toBeDefined();
        expect(nodeIds.has(mission.conceptId), `Invalid conceptId ${mission.conceptId}`).toBe(true);

        const mLoc = bundle.defender.missions[mission.id];
        expect(mLoc, `Missing ${lang} defender mission ${mission.id}`).toBeDefined();
        expect(mLoc.title.length).toBeGreaterThan(2);
        expect(mLoc.subtitle.length).toBeGreaterThan(2);
        expect(mLoc.cardSummary.length).toBeGreaterThan(5);
        expect(mLoc.briefing.length).toBeGreaterThan(10);
        expect(mLoc.modelTag.length).toBeGreaterThan(1);
        expect(mLoc.debrief.headline.length).toBeGreaterThan(3);
        expect(mLoc.debrief.takeaway.length).toBeGreaterThan(10);
        expect(mLoc.debrief.realWorldNote.length).toBeGreaterThan(10);

        for (const goal of mission.goals) {
          expect(mLoc.goals[goal.id]?.label.length).toBeGreaterThan(2);
        }

        for (const step of mission.steps) {
          const sLoc = mLoc.steps[step.id];
          expect(sLoc, `Missing ${lang} defender step ${mission.id}.${step.id}`).toBeDefined();
          expect(sLoc.headline.length).toBeGreaterThan(2);
          expect(sLoc.senderLabel.length).toBeGreaterThan(2);
          expect(sLoc.incidentText.length).toBeGreaterThan(10);

          for (const tool of step.availableTools) {
            expect(
              sLoc.tools[tool.kind]?.finding.length,
              `Missing finding ${lang} ${mission.id}.${step.id}.${tool.kind}`
            ).toBeGreaterThan(5);
          }

          for (const choice of step.choices) {
            const cLoc = sLoc.choices[choice.id];
            expect(cLoc, `Missing ${lang} defender choice ${mission.id}.${step.id}.${choice.id}`).toBeDefined();
            expect(cLoc.label.length).toBeGreaterThan(5);
            expect(cLoc.hint.length).toBeGreaterThan(5);
            expect(cLoc.outcomeTitle.length).toBeGreaterThan(2);
            expect(cLoc.outcomeText.length).toBeGreaterThan(5);
          }
        }
      }
    }

    // Glossary term count parity between DE and EN
    expect(DE_LOCALE.glossary.length).toBe(EN_LOCALE.glossary.length);
  });

  it('has valid concept map nodes, edges, and bidirectional level links in DE and EN', () => {
    const nodeIds = new Set(CONCEPT_NODES.map((n) => n.id));
    expect(CONCEPT_NODES.length).toBeGreaterThanOrEqual(10);

    for (const node of CONCEPT_NODES) {
      expect(DE_LOCALE.concepts[node.id], `Missing DE concept locale ${node.id}`).toBeDefined();
      expect(EN_LOCALE.concepts[node.id], `Missing EN concept locale ${node.id}`).toBeDefined();
      expect(node.levelIds.length).toBeGreaterThan(0);
      for (const lid of node.levelIds) {
        expect(LEVEL_BY_ID[lid], `Unknown levelId ${lid} on concept ${node.id}`).toBeDefined();
      }
    }

    for (const edge of CONCEPT_EDGES) {
      expect(nodeIds.has(edge.from), `Invalid edge.from ${edge.from}`).toBe(true);
      expect(nodeIds.has(edge.to), `Invalid edge.to ${edge.to}`).toBe(true);
    }

    for (const level of ALL_LEVELS) {
      expect(level.conceptIds.length).toBeGreaterThan(0);
      for (const cid of level.conceptIds) {
        expect(nodeIds.has(cid), `Unknown conceptId ${cid} in level ${level.id}`).toBe(true);
      }
    }
  });

  it('can play every single level cleanly across multiple branching paths (including Auto-Mode)', () => {
    for (const level of ALL_LEVELS) {
      for (const strategy of ['first', 'last'] as const) {
        let state = createInitialLevelState(level);
        let guard = 0;

        while (state.status !== 'completed' && guard < 25) {
          guard += 1;
          if (state.status === 'playing') {
            if (state.autoModeActive) {
              state = stepAutoModeTurn(level, state);
            } else {
              const turn = level.turns[state.turnIndex];
              const available = getAvailableChoices(turn, state.flags);
              expect(
                available.length,
                `No available choices in ${level.id}.${turn.id} (${strategy})`
              ).toBeGreaterThan(0);
              const pick = strategy === 'first' ? available[0] : available[available.length - 1];
              state = applyPlayerChoice(level, state, pick.id);
            }
          } else {
            state = advanceFromFeedback(level, state);
          }
        }

        expect(state.status, `Level ${level.id} (${strategy}) did not complete`).toBe('completed');
        expect(state.history).toHaveLength(level.turns.length);
      }
    }
  });

  it('provides at least 3 manual choices on every reachable manual turn across all 17 levels and hides onlyInAutoMode options', () => {
    for (const level of ALL_LEVELS) {
      // Explore all reachable flag sets per turn index for manual play
      let reachableFlagSets: Set<string>[] = [new Set()];

      level.turns.forEach((turn, turnIdx) => {
        const nextFlagSetsMap = new Map<string, Set<string>>();

        for (const flagSet of reachableFlagSets) {
          const flags = Array.from(flagSet);
          const available = getAvailableChoices(turn, flags);

          expect(
            available.length,
            `Expected >= 3 manual choices in ${level.id}.${turn.id} with flags [${flags.join(',')}], got ${available.length}`
          ).toBeGreaterThanOrEqual(3);

          for (const choice of available) {
            expect(
              choice.onlyInAutoMode,
              `onlyInAutoMode choice ${choice.id} leaked into manual play in ${level.id}.${turn.id}`
            ).not.toBe(true);

            // Only continue manual reachability along choices that don't force immediate Auto-Mode
            const delta = choice.effects.trainingScoreDelta ?? 0;
            const triggersAuto =
              Boolean(level.autoModeConfig) &&
              (Boolean(choice.effects.triggersGoalShift) ||
                (level.initialTrainingScore ?? 50) + delta <
                  (level.autoModeConfig?.triggerBelowTrainingScore ?? -999));

            if (!triggersAuto) {
              const nextFlags = new Set(flagSet);
              for (const f of choice.effects.setsFlags ?? []) {
                nextFlags.add(f);
              }
              const key = Array.from(nextFlags).sort().join('|');
              nextFlagSetsMap.set(key, nextFlags);
            }
          }
        }

        // Advance to next turn's reachable manual flag sets
        if (turnIdx < level.turns.length - 1) {
          reachableFlagSets = Array.from(nextFlagSetsMap.values());
          expect(
            reachableFlagSets.length,
            `No non-Auto-Mode path survived turn ${level.id}.${turn.id}`
          ).toBeGreaterThan(0);
        }
      });
    }
  });
});

