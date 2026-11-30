/**
 * Variable schema as **introduced in bypp format v41** — v16 with a number's
 * and a formula's `gameDisplay` gone.
 *
 * Up to v40 a number said how it showed in play on itself: where (`strip`,
 * `token`, `portrait`), to whom (`audience`) and how it looked (`color`,
 * `icon`, `pipsIcon`, a formula's `max` / `maxVariable`). From v41 an
 * attributes set's widget says all of it, each in its own fields (see
 * `widget.v19.schema`): a document's set dresses a bundle's numbers as it
 * likes, without touching them.
 *
 * An `entitySpawnRef`'s `gameDisplay` (the spawns it holds, as states) is
 * unchanged.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import {
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  DataTableLookupVariableV16Schema,
  DataTableRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
  FormulaVariableV16Schema,
  ImageVariableV16Schema,
  NumberVariableV16Schema,
  RollVariableV16Schema,
  TextVariableV16Schema,
} from "./variable.v16.schema";

export const NumberVariableV17Schema = NumberVariableV16Schema.omit({
  gameDisplay: true,
});
export const FormulaVariableV17Schema = FormulaVariableV16Schema.omit({
  gameDisplay: true,
});

export type NumberVariableV17 = z.infer<typeof NumberVariableV17Schema>;
export type FormulaVariableV17 = z.infer<typeof FormulaVariableV17Schema>;

/**
 * Discriminated union of all variable variants as of bypp v41. Narrow with
 * `variable.type`.
 */
export const VariableV17Schema = z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV16Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema,
]);

export type VariableV17 = z.infer<typeof VariableV17Schema>;
