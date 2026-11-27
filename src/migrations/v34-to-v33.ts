import type { BeyondPaperV33 } from "../schemas/bypp.v33.schema";
import type { BeyondPaperV34 } from "../schemas/bypp.v34.schema";
import type { Migrator } from "./types";

/**
 * v34 → v33 (downgrade): mirror of `v33-to-v34`. **Lossy.**
 *
 * v33 knows no entity icon: every entity loses `icon` and `hue`, and a reader
 * draws the ones without an image as it did before.
 */
export const v34ToV33: Migrator<BeyondPaperV34, BeyondPaperV33> = (v34) => ({
  ...v34,
  version: 33,
  entities: v34.entities.map(({ icon: _icon, hue: _hue, ...entity }) => entity),
});
