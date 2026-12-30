import type { DataTableConditionV46 } from "../models/chunk.v46.schema";
import type { ChunkV49, DataTableConditionV49 } from "../models/chunk.v49.schema";
import type { BeyondPaperV48 } from "../schemas/bypp.v48.schema";
import type { BeyondPaperV49 } from "../schemas/bypp.v49.schema";
import { VariableChoiceUidSchema } from "../uid";
import type { Migrator } from "./types";

/** The uid of nothing: neither a yes/no, nor an option, nor a row. */
const NO_ROW = VariableChoiceUidSchema.parse("no-row");

/**
 * v49 → v48 (downgrade): mirror of `v48-to-v49`. **Lossy.**
 *
 * v48 filters on no number, so a line that compares one becomes a line that
 * holds for no row. The block keeps its name, its columns and its other
 * lines, and shows none of its rows: without that line, it would show those
 * its author had left out.
 */
export const v49ToV48: Migrator<BeyondPaperV49, BeyondPaperV48> = (v49) => ({
  ...v49,
  version: 48,
  chunks: v49.chunks.map(toChunkV46),
});

function toChunkV46(chunk: ChunkV49): BeyondPaperV48["chunks"][number] {
  if (chunk.type !== "dataTable") {
    return chunk;
  }
  const { onlyRows, ...rest } = chunk;
  return onlyRows ? { ...rest, onlyRows: onlyRows.map(toLineV46) } : rest;
}

const toLineV46 = (line: DataTableConditionV49): DataTableConditionV46 =>
  "values" in line ? line : { columnUid: line.columnUid, values: [NO_ROW] };
