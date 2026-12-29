import type { BeyondPaperV46 } from "../schemas/bypp.v46.schema";
import type { BeyondPaperV47 } from "../schemas/bypp.v47.schema";
import type { Migrator } from "./types";

/**
 * v47 → v46 (downgrade): mirror of `v46-to-v47`. **Lossy.**
 *
 * v46 knows no currency: a Gold piece becomes a countable item like any
 * other, and Rana still has 37 of them. It loses its abbreviation, its
 * position and whether it writes prices.
 *
 * The reserved `system-price` key stays in `data`: a v46 reader that does not
 * know it finds no variable for it and reads nothing.
 */
export const v47ToV46: Migrator<BeyondPaperV47, BeyondPaperV46> = (v47) => ({
  ...v47,
  version: 46,
  entities: v47.entities.map((entity) =>
    entity.item?.kind === "countable"
      ? { ...entity, item: { kind: "countable" as const } }
      : entity,
  ),
});
