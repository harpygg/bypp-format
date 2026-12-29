import { a0 as EntitySpawnUid, E as EntityUid, _ as EntityModeUid, V as VariableUid, b as VariableChoiceUid } from './scene.v2.schema-BlaGs4B2.cjs';
import { z } from 'zod/v3';

declare const SpawnOwnerV2Schema: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
    kind: z.ZodLiteral<"entity">;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    kind: "entity";
}, {
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    kind: "entity";
}>, z.ZodObject<{
    kind: z.ZodLiteral<"spawn">;
    uid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    kind: "spawn";
}, {
    uid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    kind: "spawn";
}>]>;
type SpawnOwnerV2 = z.infer<typeof SpawnOwnerV2Schema>;
declare const EntitySpawnV2Schema: z.ZodObject<{
    uid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
    entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    owner: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"entity">;
        uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "entity";
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "entity";
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"spawn">;
        uid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "spawn";
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "spawn";
    }>]>>;
    label: z.ZodOptional<z.ZodString>;
    activeModes: z.ZodOptional<z.ZodArray<z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>, "many">>;
    stackOrder: z.ZodOptional<z.ZodArray<z.ZodObject<{
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }>, "many">>;
} & {
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    entityUid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    label?: string | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    activeModes?: EntityModeUid[] | undefined;
    owner?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "entity";
    } | {
        uid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "spawn";
    } | undefined;
}, {
    uid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    entityUid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    label?: string | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    activeModes?: EntityModeUid[] | undefined;
    owner?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "entity";
    } | {
        uid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "spawn";
    } | undefined;
}>;
type EntitySpawnV2 = z.infer<typeof EntitySpawnV2Schema>;

declare const EntityModeV31Schema: z.ZodObject<{
    uid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
    label: z.ZodRecord<z.ZodString, z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
    arrival: z.ZodEnum<["off", "on"]>;
    locked: z.ZodOptional<z.ZodLiteral<true>>;
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        color: string;
    }, {
        color: string;
    }>>;
    updates: z.ZodDefault<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        formula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    uid: string & {
        readonly __bypp_flavor?: "EntityModeUid" | undefined;
    };
    label: Record<string, string>;
    updates: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[];
    arrival: "off" | "on";
    icon?: string | undefined;
    locked?: true | undefined;
    gameDisplay?: {
        color: string;
    } | undefined;
}, {
    uid: string & {
        readonly __bypp_flavor?: "EntityModeUid" | undefined;
    };
    label: Record<string, string>;
    arrival: "off" | "on";
    icon?: string | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    locked?: true | undefined;
    gameDisplay?: {
        color: string;
    } | undefined;
}>;
type EntityModeV31 = z.infer<typeof EntityModeV31Schema>;
/**
 * One checked mode of one spawn, in the order a bearer stacks them on every
 * attribute they change: Rana's bracer's Bulwark before its Worn,
 * `[{ spawnUid: "bracer", modeUid: "bulwark" }, { spawnUid: "bracer",
 * modeUid: "worn" }]`. Ids, never names, so renaming keeps the place.
 */
declare const StackOrderEntryV31Schema: z.ZodObject<{
    spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
    modeUid: z.ZodType<EntityModeUid, z.ZodTypeDef, EntityModeUid>;
}, "strip", z.ZodTypeAny, {
    spawnUid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    modeUid: string & {
        readonly __bypp_flavor?: "EntityModeUid" | undefined;
    };
}, {
    spawnUid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    modeUid: string & {
        readonly __bypp_flavor?: "EntityModeUid" | undefined;
    };
}>;
type StackOrderEntryV31 = z.infer<typeof StackOrderEntryV31Schema>;

declare const ShortcutActionFromV31Schema: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
    kind: z.ZodLiteral<"subject">;
}, "strip", z.ZodTypeAny, {
    kind: "subject";
}, {
    kind: "subject";
}>, z.ZodObject<{
    kind: z.ZodLiteral<"linked">;
    entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
}, "strip", z.ZodTypeAny, {
    entityUid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    kind: "linked";
}, {
    entityUid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    kind: "linked";
}>, z.ZodObject<{
    kind: z.ZodLiteral<"held">;
    spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
}, "strip", z.ZodTypeAny, {
    spawnUid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    kind: "held";
}, {
    spawnUid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    kind: "held";
}>]>;
type ShortcutActionFromV31 = z.infer<typeof ShortcutActionFromV31Schema>;
declare const EntityShortcutV31Schema: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
    kind: z.ZodLiteral<"action">;
    actionKey: z.ZodString;
    from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"subject">;
    }, "strip", z.ZodTypeAny, {
        kind: "subject";
    }, {
        kind: "subject";
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"linked">;
        entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    }, "strip", z.ZodTypeAny, {
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "linked";
    }, {
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "linked";
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"held">;
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "held";
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "held";
    }>]>;
}, "strip", z.ZodTypeAny, {
    kind: "action";
    actionKey: string;
    from: {
        kind: "subject";
    } | {
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "linked";
    } | {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "held";
    };
}, {
    kind: "action";
    actionKey: string;
    from: {
        kind: "subject";
    } | {
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        kind: "linked";
    } | {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "held";
    };
}>, z.ZodObject<{
    kind: z.ZodLiteral<"item">;
    spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
}, "strip", z.ZodTypeAny, {
    spawnUid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    kind: "item";
}, {
    spawnUid: string & {
        readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
    };
    kind: "item";
}>]>;
type EntityShortcutV31 = z.infer<typeof EntityShortcutV31Schema>;
declare const EntityShortcutRowV31Schema: z.ZodObject<{
    slots: z.ZodArray<z.ZodNullable<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"action">;
        actionKey: z.ZodString;
        from: z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"subject">;
        }, "strip", z.ZodTypeAny, {
            kind: "subject";
        }, {
            kind: "subject";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"linked">;
            entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
        }, "strip", z.ZodTypeAny, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            kind: "linked";
        }, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            kind: "linked";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"held">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "held";
        }, {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "held";
        }>]>;
    }, "strip", z.ZodTypeAny, {
        kind: "action";
        actionKey: string;
        from: {
            kind: "subject";
        } | {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            kind: "linked";
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "held";
        };
    }, {
        kind: "action";
        actionKey: string;
        from: {
            kind: "subject";
        } | {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            kind: "linked";
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "held";
        };
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"item">;
        spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
    }, "strip", z.ZodTypeAny, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "item";
    }, {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "item";
    }>]>>, "many">;
}, "strip", z.ZodTypeAny, {
    slots: ({
        kind: "action";
        actionKey: string;
        from: {
            kind: "subject";
        } | {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            kind: "linked";
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "held";
        };
    } | {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "item";
    } | null)[];
}, {
    slots: ({
        kind: "action";
        actionKey: string;
        from: {
            kind: "subject";
        } | {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            kind: "linked";
        } | {
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
            kind: "held";
        };
    } | {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        kind: "item";
    } | null)[];
}>;
type EntityShortcutRowV31 = z.infer<typeof EntityShortcutRowV31Schema>;

export { type EntityShortcutRowV31 as E, type StackOrderEntryV31 as S, type EntityModeV31 as a, EntityModeV31Schema as b, type EntityShortcutV31 as c, EntityShortcutRowV31Schema as d, EntityShortcutV31Schema as e, type EntitySpawnV2 as f, EntitySpawnV2Schema as g, type ShortcutActionFromV31 as h, ShortcutActionFromV31Schema as i, type SpawnOwnerV2 as j, SpawnOwnerV2Schema as k, StackOrderEntryV31Schema as l };
