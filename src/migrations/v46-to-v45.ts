import type { ChunkV46 } from "../models/chunk.v46.schema";
import type { BeyondPaperV45 } from "../schemas/bypp.v45.schema";
import type { BeyondPaperV46 } from "../schemas/bypp.v46.schema";
import type { Migrator } from "./types";

type ChunkV12 = BeyondPaperV45["chunks"][number];

/**
 * v46 → v45 (downgrade): mirror of `v45-to-v46`. **Lossy.**
 *
 * v45 has no data table block, so each one becomes a markdown block naming
 * its table: a reader knows where to look, and the page keeps its block, with
 * its own name and heading. Its rows, its columns and its filter are lost. A
 * table another bundle carries cannot be named: that block is left empty.
 *
 * A big number loses `showMax`: a hidden maximum shows again.
 */
export const v46ToV45: Migrator<BeyondPaperV46, BeyondPaperV45> = (v46) => {
  const tableNames = new Map(
    v46.dataTables.map(({ uid, name }) => [
      uid,
      name.en ?? Object.values(name)[0] ?? "",
    ]),
  );

  function toMarkdown(chunk: ChunkV46): ChunkV12 {
    if (chunk.type !== "dataTable") {
      return chunk;
    }
    const {
      dataTableUid,
      columnUids: _columnUids,
      onlyRows: _onlyRows,
      ...base
    } = chunk;
    return {
      ...base,
      type: "markdown",
      content: tableNames.get(dataTableUid) ?? "",
    };
  }

  return {
    ...v46,
    version: 45,
    chunks: v46.chunks.map(toMarkdown),
    widgets: v46.widgets.map((widget) => {
      if (widget.type !== "bigNumber") {
        return widget;
      }
      const { showMax: _showMax, ...rest } = widget;
      return rest;
    }),
  };
};
