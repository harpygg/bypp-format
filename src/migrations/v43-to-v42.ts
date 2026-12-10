import type { EntityV13 } from "../models/entity.v13.schema";
import type { EntityV14 } from "../models/entity.v14.schema";
import type { BeyondPaperV42 } from "../schemas/bypp.v42.schema";
import type { BeyondPaperV43 } from "../schemas/bypp.v43.schema";
import type { Migrator } from "./types";

/**
 * v43 → v42 (downgrade): mirror of `v42-to-v43`. **Lossy.**
 *
 * v42 knows neither aspects nor vehicles, nor one of a kind:
 *   • an aspect becomes a note: Fighter keeps its modes and actions;
 *   • a unique vehicle becomes a place: the Falcon keeps its scenes and its
 *     hold, and loses its token;
 *   • a vehicle in copies becomes a creature: the speeder keeps its token and
 *     its hold;
 *   • a unique creature or item loses `unique`: Smaug and the One Ring are
 *     played in copies again;
 *   • where a type is named (a sub-type's base, a sheet's targets, a
 *     reference's `targetsTypes`), `aspect` becomes `note` and `vehicle` is
 *     dropped: its vehicles become places or creatures, no single type fits.
 *     A sub-type on vehicles goes; its vehicles then sit on their type.
 */
export const v43ToV42: Migrator<BeyondPaperV43, BeyondPaperV42> = (v43) => ({
  ...v43,
  version: 42,
  entities: v43.entities.map(toV13),
  entitySubtypes: v43.entitySubtypes.flatMap((subtype) =>
    subtype.baseType === "vehicle"
      ? []
      : [{ ...subtype, baseType: subtype.baseType === "aspect" ? "note" : subtype.baseType }],
  ),
  datasets: v43.datasets.map((dataset) => ({
    ...dataset,
    targets: toV42Types(dataset.targets),
  })),
  variables: v43.variables.map((variable) =>
    "targetsTypes" in variable && variable.targetsTypes
      ? { ...variable, targetsTypes: toV42Types(variable.targetsTypes) }
      : variable,
  ),
});

/** Type names, sub-type uids and tag uids alike: only the two new names move. */
function toV42Types<T extends string>(names: readonly T[]): T[] {
  return names.flatMap((name): T[] => {
    if (name === "vehicle") {
      return [];
    }
    return [name === "aspect" ? ("note" as T) : name];
  });
}

function toV13(entity: EntityV14): EntityV13 {
  switch (entity.type) {
    case "aspect":
      return { ...entity, type: "note" };
    case "vehicle": {
      const { unique, scenesUids, ...rest } = entity;
      return unique
        ? { ...rest, type: "place", scenesUids }
        : { ...rest, type: "creature" };
    }
    case "creature":
    case "item": {
      const { unique: _unique, ...rest } = entity;
      return rest;
    }
    default:
      return entity;
  }
}
