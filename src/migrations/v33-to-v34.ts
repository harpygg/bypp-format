import type { BeyondPaperV33 } from "../schemas/bypp.v33.schema";
import type { BeyondPaperV34 } from "../schemas/bypp.v34.schema";
import type { Migrator } from "./types";

/**
 * v33 → v34 (upgrade). **Non-lossy.**
 *
 * A v33 entity names no icon of its own: it stays without one, which is what
 * a v34 reader draws when `icon` and `hue` are absent. Nothing is synthesized
 * — an entity's type says nothing of the icon its author would pick.
 */
export const v33ToV34: Migrator<BeyondPaperV33, BeyondPaperV34> = (v33) => ({
  ...v33,
  version: 34,
});
