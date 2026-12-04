import type { BeyondPaperV41 } from "../schemas/bypp.v41.schema";
import type { BeyondPaperV42 } from "../schemas/bypp.v42.schema";
import type { Migrator } from "./types";

/**
 * v41 → v42 (upgrade). **Non-lossy.**
 *
 * A v41 action gives no option and no entity: it stays so, which is what a
 * v42 reader reads when `lists` and `entityLists` are absent.
 */
export const v41ToV42: Migrator<BeyondPaperV41, BeyondPaperV42> = (v41) => ({
  ...v41,
  version: 42,
});
