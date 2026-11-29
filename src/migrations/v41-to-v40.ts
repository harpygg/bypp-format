import type { BeyondPaperV40 } from "../schemas/bypp.v40.schema";
import type { BeyondPaperV41 } from "../schemas/bypp.v41.schema";
import type { Migrator } from "./types";

/**
 * v41 → v40 (downgrade): mirror of `v40-to-v41`. **Lossy.**
 *
 * A big number loses its `icon`. A number gets no `gameDisplay` back: its
 * set's widgets keep their colours, a v40 reader that drew a number's look
 * from the number draws its own default.
 */
export const v41ToV40: Migrator<BeyondPaperV41, BeyondPaperV40> = (v41) => ({
  ...v41,
  version: 40,
  widgets: v41.widgets.map((widget) => {
    if (widget.type !== "bigNumber") {
      return widget;
    }
    const { icon: _icon, ...rest } = widget;
    return rest;
  }),
});
