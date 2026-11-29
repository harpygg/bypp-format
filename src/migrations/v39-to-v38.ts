import type { BeyondPaperV38 } from "../schemas/bypp.v38.schema";
import type { BeyondPaperV39 } from "../schemas/bypp.v39.schema";
import type { Migrator } from "./types";

/**
 * v39 → v38 (downgrade): mirror of `v38-to-v39`. **Lossy.**
 *
 * v38 knows no mode checked on a character itself: each character loses
 * `activeModes`, its modes back in their arrival state. Its modes themselves
 * are kept.
 */
export const v39ToV38: Migrator<BeyondPaperV39, BeyondPaperV38> = (v39) => ({
  ...v39,
  version: 38,
  entities: v39.entities.map((entity) => {
    if (entity.type !== "character") {
      return entity;
    }
    const { activeModes: _activeModes, ...character } = entity;
    return character;
  }),
});
