import type { BeyondPaperV43 } from "../schemas/bypp.v43.schema";
import type { BeyondPaperV44 } from "../schemas/bypp.v44.schema";
import type { Migrator } from "./types";

/**
 * v44 → v43 (downgrade): mirror of `v43-to-v44`. **Lossy.**
 *
 * v43 knows no action that asks: every `roll` variable and every entity's own
 * action loses `prompts`. Its formulas keep their `$?` references, which then
 * read nothing: the sword always rolls as if no grip was picked.
 */
export const v44ToV43: Migrator<BeyondPaperV44, BeyondPaperV43> = (v44) => ({
  ...v44,
  version: 43,
  variables: v44.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { prompts: _prompts, ...rest } = variable;
    return rest;
  }),
  entities: v44.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(({ prompts: _prompts, ...action }) => action),
  })),
});
