import type { BeyondPaperV44 } from "../schemas/bypp.v44.schema";
import type { BeyondPaperV45 } from "../schemas/bypp.v45.schema";
import type { Migrator } from "./types";

/**
 * v45 → v44 (downgrade): mirror of `v44-to-v45`. **Lossy.**
 *
 * v44 knows no outcome: every `roll` variable and every entity's own action
 * loses `zone`. What is written flat beside it, its top, stays: the Attack
 * still rolls its 1d20, then neither hits nor misses.
 */
export const v45ToV44: Migrator<BeyondPaperV45, BeyondPaperV44> = (v45) => ({
  ...v45,
  version: 44,
  variables: v45.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { zone: _zone, ...rest } = variable;
    return rest;
  }),
  entities: v45.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(({ zone: _zone, ...action }) => action),
  })),
});
