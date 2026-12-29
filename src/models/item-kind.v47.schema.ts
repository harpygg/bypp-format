/**
 * Item kinds as **introduced in bypp format v47**: a countable item may be a
 * currency.
 *
 *  - `currency` — what makes a countable item money: the Gold piece. Absent,
 *    a countable item like any other: arrows. Its value is its own
 *    `system-price` (`system-variable.v47`), 100 when the Copper piece is
 *    worth 1.
 *  - `currency.abbreviation` — how an amount names it: "gp", "$". Never
 *    blank.
 *  - `currency.position` — where that goes: `before` the number, with no
 *    space, "$20", or `after` it, with one, "15 gp".
 *  - `currency.writesPrices` — whether a price may be written with it. True
 *    for the Copper, Silver and Gold pieces; false for the Platinum piece,
 *    which counts in a purse while nobody writes "1 pp" for "10 gp".
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";

export const CurrencyV47Schema = z.object({
  abbreviation: z.string().regex(/\S/),
  position: z.enum(["before", "after"]),
  writesPrices: z.boolean(),
});

export type CurrencyV47 = z.infer<typeof CurrencyV47Schema>;

export const ItemKindV47Schema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("container"),
    slots: z.number().int().positive(),
  }),
  z.object({
    kind: z.literal("countable"),
    currency: CurrencyV47Schema.optional(),
  }),
]);

export type ItemKindV47 = z.infer<typeof ItemKindV47Schema>;
