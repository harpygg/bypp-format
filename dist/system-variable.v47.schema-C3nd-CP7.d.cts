import { z } from 'zod/v3';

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

declare const CurrencyV47Schema: z.ZodObject<{
    abbreviation: z.ZodString;
    position: z.ZodEnum<["before", "after"]>;
    writesPrices: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    position: "before" | "after";
    abbreviation: string;
    writesPrices: boolean;
}, {
    position: "before" | "after";
    abbreviation: string;
    writesPrices: boolean;
}>;
type CurrencyV47 = z.infer<typeof CurrencyV47Schema>;
declare const ItemKindV47Schema: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
    kind: z.ZodLiteral<"container">;
    slots: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    kind: "container";
    slots: number;
}, {
    kind: "container";
    slots: number;
}>, z.ZodObject<{
    kind: z.ZodLiteral<"countable">;
    currency: z.ZodOptional<z.ZodObject<{
        abbreviation: z.ZodString;
        position: z.ZodEnum<["before", "after"]>;
        writesPrices: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        position: "before" | "after";
        abbreviation: string;
        writesPrices: boolean;
    }, {
        position: "before" | "after";
        abbreviation: string;
        writesPrices: boolean;
    }>>;
}, "strip", z.ZodTypeAny, {
    kind: "countable";
    currency?: {
        position: "before" | "after";
        abbreviation: string;
        writesPrices: boolean;
    } | undefined;
}, {
    kind: "countable";
    currency?: {
        position: "before" | "after";
        abbreviation: string;
        writesPrices: boolean;
    } | undefined;
}>]>;
type ItemKindV47 = z.infer<typeof ItemKindV47Schema>;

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

declare const SystemVariableUidV47Schema: z.ZodEnum<["system-name", "system-description", "system-image", "system-inventory", "system-quantity", "system-weight", "system-summons", "system-price"]>;
type SystemVariableUidV47 = z.infer<typeof SystemVariableUidV47Schema>;

export { type CurrencyV47 as C, type ItemKindV47 as I, type SystemVariableUidV47 as S, CurrencyV47Schema as a, ItemKindV47Schema as b, SystemVariableUidV47Schema as c };
