import { d as ActionZoneV48 } from './dataset.v9.schema-Bf1LJpME.cjs';
import { V as VariableUid, a as DatasetUid, aG as DatasetCategoryUid, h as DataTableUid, i as DataTableColumnUid, j as DataTableRowUid, T as TagUid, b as VariableChoiceUid, E as EntityUid } from './scene.v2.schema-CNpyUn91.cjs';
import { z } from 'zod/v3';

declare const NumberVariableV22Schema: z.ZodObject<Omit<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"number">;
    defaultValue: z.ZodOptional<z.ZodNumber>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        audience: z.ZodOptional<z.ZodString>;
        pipsIcon: z.ZodOptional<z.ZodString>;
        strip: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        token: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        portrait: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            place: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            place: string;
            kind: string;
        }, {
            place: string;
            kind: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        icon?: string | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        icon?: string | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }>>;
} & {
    refresh: z.ZodOptional<z.ZodString>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "gameDisplay"> & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "number";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    min?: number | undefined;
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: number | undefined;
    maxVariable?: VariableUid | null | undefined;
    step?: number | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "number";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    min?: number | undefined;
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: number | undefined;
    maxVariable?: VariableUid | null | undefined;
    step?: number | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const TextVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"text">;
    maxChars: z.ZodOptional<z.ZodNumber>;
    defaultValue: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "text";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: string | undefined;
    maxChars?: number | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "text";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: string | undefined;
    maxChars?: number | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const BooleanVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"boolean">;
    defaultValue: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "boolean";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "boolean";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const ChoiceVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"choice">;
    isMultiple: z.ZodOptional<z.ZodBoolean>;
    hasNumericValue: z.ZodOptional<z.ZodBoolean>;
    hasIcon: z.ZodOptional<z.ZodBoolean>;
    defaultOptionUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>;
        icon: z.ZodOptional<z.ZodString>;
        value: z.ZodOptional<z.ZodNumber>;
    } & {
        label: z.ZodRecord<z.ZodString, z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }>, "many">>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "choice";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    options?: {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }[] | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    hasNumericValue?: boolean | undefined;
    hasIcon?: boolean | undefined;
    defaultOptionUids?: VariableChoiceUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "choice";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    options?: {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }[] | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    hasNumericValue?: boolean | undefined;
    hasIcon?: boolean | undefined;
    defaultOptionUids?: VariableChoiceUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const FormulaVariableV22Schema: z.ZodObject<Omit<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"formula">;
    formula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        audience: z.ZodOptional<z.ZodString>;
        pipsIcon: z.ZodOptional<z.ZodString>;
        strip: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        token: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        portrait: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            place: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            place: string;
            kind: string;
        }, {
            place: string;
            kind: string;
        }>>;
    } & {
        max: z.ZodOptional<z.ZodNumber>;
        maxVariable: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    }, "strip", z.ZodTypeAny, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        max?: number | undefined;
        icon?: string | undefined;
        maxVariable?: VariableUid | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        max?: number | undefined;
        icon?: string | undefined;
        maxVariable?: VariableUid | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "gameDisplay"> & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "formula";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    formula?: string | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "formula";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    formula?: string | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const RollVariableV22Schema: z.ZodObject<{
    type: z.ZodLiteral<"roll">;
    name: z.ZodString;
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    diceFormula: z.ZodOptional<z.ZodString>;
    visual: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"awesome">;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "awesome";
        icon: string;
    }, {
        type: "awesome";
        icon: string;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"compo">;
        icons: z.ZodRecord<z.ZodString, z.ZodObject<{
            icon: z.ZodNullable<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
            rotate: z.ZodOptional<z.ZodNumber>;
            revert: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }>]>>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    rolls: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        diceFormula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        diceFormula: string;
        key: string;
    }, {
        label: string;
        diceFormula: string;
        key: string;
    }>, "many">>;
    updates: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    log: z.ZodOptional<z.ZodString>;
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
    lists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }>, "many">>;
    entityLists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        entityUids: z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }>, "many">>;
    prompts: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"number">;
        defaultNumber: z.ZodOptional<z.ZodNumber>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"boolean">;
        defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        defaultValue: z.ZodOptional<z.ZodString>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"choice">;
        options: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            key: string;
        }, {
            label: string;
            key: string;
        }>, "many">;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }>]>, "many">>;
} & {
    zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV48 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV48 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const DataTableRefVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableRef">;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    labelColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    valueColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    iconColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    isMultiple: z.ZodOptional<z.ZodBoolean>;
    defaultRowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    labelColumnUid?: DataTableColumnUid | undefined;
    valueColumnUid?: DataTableColumnUid | undefined;
    iconColumnUid?: DataTableColumnUid | undefined;
    defaultRowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "dataTableRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    labelColumnUid?: DataTableColumnUid | undefined;
    valueColumnUid?: DataTableColumnUid | undefined;
    iconColumnUid?: DataTableColumnUid | undefined;
    defaultRowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const DataTableLookupVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableLookup">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "dataTableLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const ImageVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"image">;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "image";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "image";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const DataTableDirectLookupVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableDirectLookup">;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    rowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
    chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableDirectLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    rowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "dataTableDirectLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    rowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const EntityRefVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"entityRef">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    targetsTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    targetsTags: z.ZodOptional<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    max: z.ZodOptional<z.ZodNumber>;
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "entityRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "entityRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const EntityLookupVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"entityLookup">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    keyVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    labelVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "entityLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    keyVariableUid?: VariableUid | undefined;
    labelVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "entityLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    keyVariableUid?: VariableUid | undefined;
    labelVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
declare const EntitySpawnRefVariableV22Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    targetsTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    targetsTags: z.ZodOptional<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    max: z.ZodOptional<z.ZodNumber>;
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    type: z.ZodLiteral<"entitySpawnRef">;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        places: z.ZodOptional<z.ZodObject<{
            strip: z.ZodOptional<z.ZodString>;
            token: z.ZodOptional<z.ZodString>;
            portrait: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        }, {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        }>>;
        audience: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    }, {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    }>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "entitySpawnRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    gameDisplay?: {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "entitySpawnRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    gameDisplay?: {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>;
type NumberVariableV22 = z.infer<typeof NumberVariableV22Schema>;
type TextVariableV22 = z.infer<typeof TextVariableV22Schema>;
type BooleanVariableV22 = z.infer<typeof BooleanVariableV22Schema>;
type ChoiceVariableV22 = z.infer<typeof ChoiceVariableV22Schema>;
type FormulaVariableV22 = z.infer<typeof FormulaVariableV22Schema>;
type RollVariableV22 = z.infer<typeof RollVariableV22Schema>;
type DataTableRefVariableV22 = z.infer<typeof DataTableRefVariableV22Schema>;
type DataTableLookupVariableV22 = z.infer<typeof DataTableLookupVariableV22Schema>;
type ImageVariableV22 = z.infer<typeof ImageVariableV22Schema>;
type DataTableDirectLookupVariableV22 = z.infer<typeof DataTableDirectLookupVariableV22Schema>;
type EntityRefVariableV22 = z.infer<typeof EntityRefVariableV22Schema>;
type EntityLookupVariableV22 = z.infer<typeof EntityLookupVariableV22Schema>;
type EntitySpawnRefVariableV22 = z.infer<typeof EntitySpawnRefVariableV22Schema>;
/**
 * Discriminated union of all variable variants as of bypp v50. Narrow with
 * `variable.type`.
 */
declare const VariableV22Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"number">;
    defaultValue: z.ZodOptional<z.ZodNumber>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        audience: z.ZodOptional<z.ZodString>;
        pipsIcon: z.ZodOptional<z.ZodString>;
        strip: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        token: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        portrait: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            place: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            place: string;
            kind: string;
        }, {
            place: string;
            kind: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        icon?: string | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        icon?: string | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }>>;
} & {
    refresh: z.ZodOptional<z.ZodString>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "gameDisplay"> & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "number";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    min?: number | undefined;
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: number | undefined;
    maxVariable?: VariableUid | null | undefined;
    step?: number | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "number";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    min?: number | undefined;
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: number | undefined;
    maxVariable?: VariableUid | null | undefined;
    step?: number | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"text">;
    maxChars: z.ZodOptional<z.ZodNumber>;
    defaultValue: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "text";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: string | undefined;
    maxChars?: number | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "text";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: string | undefined;
    maxChars?: number | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"boolean">;
    defaultValue: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "boolean";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "boolean";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    defaultValue?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"choice">;
    isMultiple: z.ZodOptional<z.ZodBoolean>;
    hasNumericValue: z.ZodOptional<z.ZodBoolean>;
    hasIcon: z.ZodOptional<z.ZodBoolean>;
    defaultOptionUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>;
        icon: z.ZodOptional<z.ZodString>;
        value: z.ZodOptional<z.ZodNumber>;
    } & {
        label: z.ZodRecord<z.ZodString, z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }>, "many">>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "choice";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    options?: {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }[] | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    hasNumericValue?: boolean | undefined;
    hasIcon?: boolean | undefined;
    defaultOptionUids?: VariableChoiceUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "choice";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    options?: {
        uid: string & {
            readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
        };
        label: Record<string, string>;
        value?: number | undefined;
        icon?: string | undefined;
    }[] | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    hasNumericValue?: boolean | undefined;
    hasIcon?: boolean | undefined;
    defaultOptionUids?: VariableChoiceUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"formula">;
    formula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        color: z.ZodString;
        icon: z.ZodOptional<z.ZodString>;
        audience: z.ZodOptional<z.ZodString>;
        pipsIcon: z.ZodOptional<z.ZodString>;
        strip: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        token: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            visibility: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            visibility: string;
        }, {
            kind: string;
            visibility: string;
        }>>;
        portrait: z.ZodOptional<z.ZodObject<{
            kind: z.ZodString;
            place: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            place: string;
            kind: string;
        }, {
            place: string;
            kind: string;
        }>>;
    } & {
        max: z.ZodOptional<z.ZodNumber>;
        maxVariable: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    }, "strip", z.ZodTypeAny, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        max?: number | undefined;
        icon?: string | undefined;
        maxVariable?: VariableUid | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }, {
        color: string;
        strip?: {
            kind: string;
            visibility: string;
        } | undefined;
        max?: number | undefined;
        icon?: string | undefined;
        maxVariable?: VariableUid | undefined;
        audience?: string | undefined;
        pipsIcon?: string | undefined;
        token?: {
            kind: string;
            visibility: string;
        } | undefined;
        portrait?: {
            place: string;
            kind: string;
        } | undefined;
    }>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
}, "gameDisplay"> & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "formula";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    formula?: string | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "formula";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    formula?: string | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<{
    type: z.ZodLiteral<"roll">;
    name: z.ZodString;
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    diceFormula: z.ZodOptional<z.ZodString>;
    visual: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"awesome">;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "awesome";
        icon: string;
    }, {
        type: "awesome";
        icon: string;
    }>, z.ZodObject<{
        type: z.ZodLiteral<"compo">;
        icons: z.ZodRecord<z.ZodString, z.ZodObject<{
            icon: z.ZodNullable<z.ZodString>;
            size: z.ZodOptional<z.ZodNumber>;
            rotate: z.ZodOptional<z.ZodNumber>;
            revert: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }, {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    }>]>>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    rolls: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        diceFormula: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        diceFormula: string;
        key: string;
    }, {
        label: string;
        diceFormula: string;
        key: string;
    }>, "many">>;
    updates: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    log: z.ZodOptional<z.ZodString>;
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
    lists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }, {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }>, "many">>;
    entityLists: z.ZodOptional<z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<["add", "remove"]>;
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        entityUids: z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }, {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }>, "many">>;
    prompts: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
        kind: z.ZodLiteral<"number">;
        defaultNumber: z.ZodOptional<z.ZodNumber>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }, {
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"boolean">;
        defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }, {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        defaultValue: z.ZodOptional<z.ZodString>;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }, {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    }>, z.ZodObject<{
        kind: z.ZodLiteral<"choice">;
        options: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            key: string;
        }, {
            label: string;
            key: string;
        }>, "many">;
        key: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }, {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    }>]>, "many">>;
} & {
    zone: z.ZodOptional<z.ZodType<ActionZoneV48, z.ZodTypeDef, ActionZoneV48>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV48 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "roll";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    depsVariablesUid?: VariableUid[] | undefined;
    diceFormula?: string | undefined;
    visual?: {
        type: "awesome";
        icon: string;
    } | {
        type: "compo";
        icons: Record<string, {
            icon: string | null;
            size?: number | undefined;
            rotate?: number | undefined;
            revert?: boolean | undefined;
        }>;
    } | undefined;
    hue?: number | null | undefined;
    rolls?: {
        label: string;
        diceFormula: string;
        key: string;
    }[] | undefined;
    updates?: {
        formula: string;
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    log?: string | undefined;
    lists?: {
        options: (VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
    }[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    entityLists?: {
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
        kind: "add" | "remove";
        entityUids: EntityUid[];
    }[] | undefined;
    zone?: ActionZoneV48 | undefined;
    prompts?: ({
        label: string;
        key: string;
        kind: "number";
        defaultNumber?: number | undefined;
    } | {
        label: string;
        key: string;
        kind: "boolean";
        defaultBoolean?: boolean | undefined;
    } | {
        label: string;
        key: string;
        kind: "text";
        defaultValue?: string | undefined;
    } | {
        options: {
            label: string;
            key: string;
        }[];
        label: string;
        key: string;
        kind: "choice";
    })[] | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableRef">;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    labelColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    valueColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    iconColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    isMultiple: z.ZodOptional<z.ZodBoolean>;
    defaultRowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    labelColumnUid?: DataTableColumnUid | undefined;
    valueColumnUid?: DataTableColumnUid | undefined;
    iconColumnUid?: DataTableColumnUid | undefined;
    defaultRowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "dataTableRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    isMultiple?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    labelColumnUid?: DataTableColumnUid | undefined;
    valueColumnUid?: DataTableColumnUid | undefined;
    iconColumnUid?: DataTableColumnUid | undefined;
    defaultRowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableLookup">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "dataTableLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"image">;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "image";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "image";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"dataTableDirectLookup">;
    dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
    columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
    rowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
    chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "dataTableDirectLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    rowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "dataTableDirectLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    dataTableUid?: DataTableUid | undefined;
    columnUid?: DataTableColumnUid | undefined;
    chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    rowUids?: DataTableRowUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"entityRef">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    targetsTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    targetsTags: z.ZodOptional<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    max: z.ZodOptional<z.ZodNumber>;
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "entityRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "entityRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"entityLookup">;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    keyVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    labelVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
    multiSeparator: z.ZodOptional<z.ZodString>;
} & {
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "entityLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    keyVariableUid?: VariableUid | undefined;
    labelVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "entityLookup";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
    multiSeparator?: string | undefined;
    sourceVariableUid?: VariableUid | undefined;
    keyVariableUid?: VariableUid | undefined;
    labelVariableUid?: VariableUid | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    icon: z.ZodOptional<z.ZodString>;
    sourceVariableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
    targetsTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    targetsTags: z.ZodOptional<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    max: z.ZodOptional<z.ZodNumber>;
    maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
} & {
    type: z.ZodLiteral<"entitySpawnRef">;
} & {
    gameDisplay: z.ZodOptional<z.ZodObject<{
        places: z.ZodOptional<z.ZodObject<{
            strip: z.ZodOptional<z.ZodString>;
            token: z.ZodOptional<z.ZodString>;
            portrait: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        }, {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        }>>;
        audience: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    }, {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    }>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
} & {
    /**
     * `true`: the reader leaves this variable out of the entity's abilities,
     * the list of what it can do and use in play, its own and that of the spawns
     * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
     * it, and what those spawns hold themselves; their modes still apply. Absent
     * or `false`: listed.
     *
     * Not the `ability` entity type: any variable, on any entity.
     *
     * It hides a line, not a value: formulas read it, and the sheet and the full
     * list of the entity's variables show it. What `gameDisplay` shows is
     * untouched: hit points left out keep their bar. The sheet has its own
     * `isHiddenFromSheet`; neither implies the other. It is no secret either:
     * nothing here says who may read the value.
     */
    isHiddenFromAbilities: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "entitySpawnRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    gameDisplay?: {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}, {
    type: "entitySpawnRef";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "VariableUid" | undefined;
    };
    datasetsUids: DatasetUid[];
    max?: number | undefined;
    label?: Record<string, string> | undefined;
    isMandatory?: boolean | undefined;
    isHiddenFromSheet?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sourceVariableUid?: VariableUid | undefined;
    maxVariable?: VariableUid | null | undefined;
    targetsTypes?: string[] | undefined;
    targetsTags?: TagUid[] | undefined;
    gameDisplay?: {
        audience?: string | undefined;
        places?: {
            strip?: string | undefined;
            token?: string | undefined;
            portrait?: boolean | undefined;
        } | undefined;
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    isHiddenFromAbilities?: boolean | undefined;
}>]>;
type VariableV22 = z.infer<typeof VariableV22Schema>;

export { type BooleanVariableV22 as B, type ChoiceVariableV22 as C, type DataTableLookupVariableV22 as D, type EntitySpawnRefVariableV22 as E, type FormulaVariableV22 as F, type ImageVariableV22 as I, type NumberVariableV22 as N, type RollVariableV22 as R, type TextVariableV22 as T, type VariableV22 as V, BooleanVariableV22Schema as a, type DataTableRefVariableV22 as b, ChoiceVariableV22Schema as c, type DataTableDirectLookupVariableV22 as d, DataTableDirectLookupVariableV22Schema as e, DataTableLookupVariableV22Schema as f, DataTableRefVariableV22Schema as g, type EntityLookupVariableV22 as h, EntityLookupVariableV22Schema as i, type EntityRefVariableV22 as j, EntityRefVariableV22Schema as k, EntitySpawnRefVariableV22Schema as l, FormulaVariableV22Schema as m, ImageVariableV22Schema as n, NumberVariableV22Schema as o, RollVariableV22Schema as p, TextVariableV22Schema as q, VariableV22Schema as r };
