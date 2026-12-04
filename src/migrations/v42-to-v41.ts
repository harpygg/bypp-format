import type { BeyondPaperV41 } from "../schemas/bypp.v41.schema";
import type { BeyondPaperV42 } from "../schemas/bypp.v42.schema";
import type { Migrator } from "./types";

/**
 * v42 → v41 (downgrade): mirror of `v41-to-v42`. **Lossy.**
 *
 * v41 knows no action giving options or entities: every `roll` variable and
 * every entity's own action loses `lists` and `entityLists`. The Mushroom's "Eat"
 * keeps its dice, its formulas and its message, and no longer poisons.
 */
export const v42ToV41: Migrator<BeyondPaperV42, BeyondPaperV41> = (v42) => ({
  ...v42,
  version: 41,
  variables: v42.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { lists: _lists, entityLists: _entityLists, ...rest } = variable;
    return rest;
  }),
  entities: v42.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(
      ({ lists: _lists, entityLists: _entityLists, ...action }) => action,
    ),
  })),
});
