import type { BeyondPaperV34 } from "../schemas/bypp.v34.schema";
import type { BeyondPaperV35 } from "../schemas/bypp.v35.schema";
import type { Migrator } from "./types";

/**
 * v35 → v34 (downgrade): mirror of `v34-to-v35`. **Lossy.**
 *
 * v34 knows no line on a list attribute: every mode loses `lists`, every
 * spawn its `choices`. The Fighter's "Level 1" keeps its formulas and no
 * longer gives its saving throws nor lets its spawns pick their skills.
 */
export const v35ToV34: Migrator<BeyondPaperV35, BeyondPaperV34> = (v35) => ({
  ...v35,
  version: 34,
  entities: v35.entities.map((entity) => ({
    ...entity,
    modes: entity.modes.map(({ lists: _lists, ...mode }) => mode),
  })),
  entitySpawns: v35.entitySpawns.map(
    ({ choices: _choices, ...spawn }) => spawn,
  ),
});
