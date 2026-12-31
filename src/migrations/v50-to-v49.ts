import type { BeyondPaperV49 } from "../schemas/bypp.v49.schema";
import type { BeyondPaperV50 } from "../schemas/bypp.v50.schema";
import type { Migrator } from "./types";

/**
 * v50 → v49 (downgrade): mirror of `v49-to-v50`. **Lossy.**
 *
 * A variable loses `isHiddenFromAbilities`: what its author had left out of
 * the abilities shows there again. No value is lost.
 */
export const v50ToV49: Migrator<BeyondPaperV50, BeyondPaperV49> = (v50) => ({
  ...v50,
  version: 49,
  variables: v50.variables.map(
    ({ isHiddenFromAbilities: _isHiddenFromAbilities, ...variable }) =>
      variable,
  ),
});
