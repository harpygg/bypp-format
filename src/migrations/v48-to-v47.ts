import type { ActionZoneV45 } from "../models/action-outcome.v45.schema";
import type { ActionZoneV48 } from "../models/action-outcome.v48.schema";
import type { BeyondPaperV47 } from "../schemas/bypp.v47.schema";
import type { BeyondPaperV48 } from "../schemas/bypp.v48.schema";
import type { Migrator } from "./types";

/**
 * v48 → v47 (downgrade): mirror of `v47-to-v48`. **Lossy.**
 *
 *  - An action rolls no table, at any depth of its outcomes; its roll, its
 *    effects, its message and its outcomes stay. A formula that read what was
 *    drawn finds nothing: a requirement on the row's key does not hold, and a
 *    message or an update that reads it cannot be computed.
 *  - An action whose `zone` was there for its table alone loses it: its top,
 *    written flat, stays.
 *  - A row loses its `key`, and keeps its text.
 *  - A dataset loses `variablesOrder`: its variables show by name again.
 */
export const v48ToV47: Migrator<BeyondPaperV48, BeyondPaperV47> = (v48) => ({
  ...v48,
  version: 47,
  variables: v48.variables.map((variable) =>
    variable.type === "roll" ? withoutTable(variable) : variable,
  ),
  entities: v48.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(withoutTable),
  })),
  randomTables: v48.randomTables.map((table) => ({
    ...table,
    rows: table.rows.map(({ key: _key, ...row }) => row),
  })),
  datasets: v48.datasets.map(
    ({ variablesOrder: _variablesOrder, ...dataset }) => dataset,
  ),
});

function withoutTable<T extends { zone?: ActionZoneV48 }>(action: T) {
  const { zone, ...rest } = action;
  // Up to v47 a zone is written for its outcomes only: the flat top says the
  // rest, and a zone left empty would hide it.
  const isForTable = zone?.table && !zone.outcomes?.length;
  return zone && !isForTable ? { ...rest, zone: toZoneV45(zone) } : rest;
}

function toZoneV45({
  table: _table,
  outcomes,
  ...zone
}: ActionZoneV48): ActionZoneV45 {
  return outcomes
    ? {
        ...zone,
        outcomes: outcomes.map((outcome) => ({
          ...outcome,
          zone: toZoneV45(outcome.zone),
        })),
      }
    : zone;
}
