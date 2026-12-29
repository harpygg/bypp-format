/**
 * Reserved variable uids, as of **bypp format v47**: v31's six
 * (`system-variable.v31`), and two more.
 *
 *  - `system-summons` — the creatures a character or a creature may summon: a
 *    list of entity uids in `data`, not of spawns as in `system-inventory`.
 *    Rana's `{ "system-summons": ["wolf", "bear"] }`. A uid the document
 *    neither carries nor `requires` is ignored.
 *  - `system-price` — what one copy of an item costs: a number, where 1 is
 *    the unit every price is counted in, the smallest currency to begin with.
 *    One added later may be worth less, 0.5, and no price moves. With a Copper
 *    piece worth 1 and a Gold piece worth 100, a longsword is
 *    `{ "system-price": 1500 }`, "15 gp". Decimals are allowed: a sling bullet
 *    costs 0.2. A formula reads it like any number. It is always the price of
 *    one: a lot costs it times its quantity.
 *    Set on the item, or on one spawn of it, whose own price wins: the chipped
 *    longsword Rana bears is 800. Absent or `null`, a spawn costs what its
 *    item does, and an item has no price. 0 is free. A negative price reads as
 *    absent.
 *    On a currency (`item-kind.v47`), it is what one coin is worth. Absent,
 *    `null`, 0 or negative, the coin is worth nothing: no price is written
 *    with it, whatever its `writesPrices`. Prices are written with the value
 *    of the currency item, never with a spawn's own.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { SystemVariableUidV31Schema } from "./system-variable.v31.schema";

export const SystemVariableUidV47Schema = z.enum([
  ...SystemVariableUidV31Schema.options,
  "system-summons",
  "system-price",
]);

export type SystemVariableUidV47 = z.infer<typeof SystemVariableUidV47Schema>;
