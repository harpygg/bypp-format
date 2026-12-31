import type { ActionZoneV48 } from "../models/action-outcome.v48.schema";
import type {
  ActionEntityListLineV51,
  ActionZoneV51,
} from "../models/action-outcome.v51.schema";
import type { ActionEntityListLineV42 } from "../models/variable.v18.schema";
import type { BeyondPaperV50 } from "../schemas/bypp.v50.schema";
import type { BeyondPaperV51 } from "../schemas/bypp.v51.schema";
import type { Migrator } from "./types";

/**
 * v51 → v50 (downgrade): mirror of `v50-to-v51`. **Lossy.**
 *
 * A line on entities loses `quantity`, at any depth of the outcomes, and
 * stays: "Starting equipment" gives 1 Arrow where it gave 20. A prompt that
 * only fed a quantity is still asked, and changes nothing.
 */
export const v51ToV50: Migrator<BeyondPaperV51, BeyondPaperV50> = (v51) => ({
  ...v51,
  version: 50,
  variables: v51.variables.map((variable) =>
    variable.type === "roll" ? withoutQuantity(variable) : variable,
  ),
  entities: v51.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(withoutQuantity),
  })),
});

function withoutQuantity<
  T extends { entityLists?: ActionEntityListLineV51[]; zone?: ActionZoneV51 },
>({ entityLists, zone, ...action }: T) {
  return {
    ...action,
    ...(entityLists ? { entityLists: entityLists.map(toLineV42) } : {}),
    ...(zone ? { zone: toZoneV48(zone) } : {}),
  };
}

function toZoneV48({
  entityLists,
  outcomes,
  ...zone
}: ActionZoneV51): ActionZoneV48 {
  return {
    ...zone,
    ...(entityLists ? { entityLists: entityLists.map(toLineV42) } : {}),
    ...(outcomes
      ? {
          outcomes: outcomes.map((outcome) => ({
            ...outcome,
            zone: toZoneV48(outcome.zone),
          })),
        }
      : {}),
  };
}

const toLineV42 = ({
  quantity: _quantity,
  ...line
}: ActionEntityListLineV51): ActionEntityListLineV42 => line;
