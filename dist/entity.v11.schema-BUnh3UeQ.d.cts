import { E as EntityUid, A as AssetUid, V as VariableUid, b as VariableChoiceUid, P as PageUid, T as TagUid, a as DatasetUid, S as SheetUid, aI as EntityActionUid, a2 as EntitySubtypeUid, a0 as EntitySpawnUid, _ as EntityModeUid, aJ as ArtistUid, j as DataTableRowUid, c as SceneUid } from './scene.v2.schema-BlaGs4B2.cjs';
import { z } from 'zod/v3';

declare const EntityBaseV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
type EntityBaseV11 = z.infer<typeof EntityBaseV11Schema>;
declare const CharacterEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"character">;
}, "strip", z.ZodTypeAny, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
type CharacterEntityV11 = z.infer<typeof CharacterEntityV11Schema>;
declare const CreatureEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"creature">;
}, "strip", z.ZodTypeAny, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
type CreatureEntityV11 = z.infer<typeof CreatureEntityV11Schema>;
declare const GroupEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"group">;
    ranks: z.ZodDefault<z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        characters: z.ZodArray<z.ZodObject<{
            entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }>, "many">>;
    charactersUids: z.ZodDefault<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    ranks: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[];
    charactersUids: EntityUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    ranks?: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[] | undefined;
    charactersUids?: EntityUid[] | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
type GroupEntityV11 = z.infer<typeof GroupEntityV11Schema>;
declare const PlaceEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    scenesUids: z.ZodDefault<z.ZodArray<z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>, "many">>;
} & {
    type: z.ZodLiteral<"place">;
}, "strip", z.ZodTypeAny, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    scenesUids: SceneUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    scenesUids?: SceneUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
type PlaceEntityV11 = z.infer<typeof PlaceEntityV11Schema>;
declare const ItemEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"item">;
}, "strip", z.ZodTypeAny, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
declare const NoteEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"note">;
}, "strip", z.ZodTypeAny, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
declare const AbilityEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"ability">;
}, "strip", z.ZodTypeAny, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
declare const StoryEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"story">;
}, "strip", z.ZodTypeAny, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
declare const EventEntityV11Schema: z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"event">;
}, "strip", z.ZodTypeAny, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>;
declare const EntityV11Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"character">;
}, "strip", z.ZodTypeAny, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "character";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"creature">;
}, "strip", z.ZodTypeAny, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "creature";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"group">;
    ranks: z.ZodDefault<z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        characters: z.ZodArray<z.ZodObject<{
            entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
            label: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }, {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }, {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }>, "many">>;
    charactersUids: z.ZodDefault<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    ranks: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[];
    charactersUids: EntityUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "group";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    ranks?: {
        label: string;
        characters: {
            entityUid: string & {
                readonly __bypp_flavor?: "EntityUid" | undefined;
            };
            label: string;
        }[];
    }[] | undefined;
    charactersUids?: EntityUid[] | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    scenesUids: z.ZodDefault<z.ZodArray<z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>, "many">>;
} & {
    type: z.ZodLiteral<"place">;
}, "strip", z.ZodTypeAny, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    scenesUids: SceneUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "place";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    scenesUids?: SceneUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"item">;
}, "strip", z.ZodTypeAny, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "item";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"note">;
}, "strip", z.ZodTypeAny, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "note";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"ability">;
}, "strip", z.ZodTypeAny, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "ability";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"story">;
}, "strip", z.ZodTypeAny, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "story";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>, z.ZodObject<{
    originalUrl: z.ZodOptional<z.ZodString>;
    thumbnailUrl: z.ZodOptional<z.ZodString>;
    squareUrl: z.ZodOptional<z.ZodString>;
    closeupUrl: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    uid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    dimensions: z.ZodOptional<z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        width: number;
        height: number;
    }, {
        width: number;
        height: number;
    }>>;
    assetUids: z.ZodOptional<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    data: z.ZodOptional<z.ZodRecord<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, "many">, z.ZodNull]>>>;
    isArchived: z.ZodDefault<z.ZodBoolean>;
    pagesOrder: z.ZodDefault<z.ZodArray<z.ZodType<PageUid, z.ZodTypeDef, PageUid>, "many">>;
    item: z.ZodOptional<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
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
    }, "strip", z.ZodTypeAny, {
        kind: "countable";
    }, {
        kind: "countable";
    }>]>>;
    displayName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    tagsUid: z.ZodDefault<z.ZodArray<z.ZodType<TagUid, z.ZodTypeDef, TagUid>, "many">>;
    sheetOverrides: z.ZodOptional<z.ZodRecord<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>>;
    actions: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntityActionUid, z.ZodTypeDef, EntityActionUid>;
        label: z.ZodRecord<z.ZodString, z.ZodString>;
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
        diceFormula: z.ZodOptional<z.ZodString>;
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
    } & {
        type: z.ZodOptional<z.ZodLiteral<"roll">>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }, {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }>, "many">>;
    subtypeUid: z.ZodOptional<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>>;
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
    synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    shortcutRows: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            }, {
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"item">;
            spawnUid: z.ZodType<EntitySpawnUid, z.ZodTypeDef, EntitySpawnUid>;
        }, "strip", z.ZodTypeAny, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        }, {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }>, "many">>;
    artistCredit: z.ZodOptional<z.ZodObject<{
        artistUid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>>;
    icon: z.ZodOptional<z.ZodString>;
    hue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
} & {
    modes: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        lists: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"kind", [z.ZodObject<{
            kind: z.ZodLiteral<"add">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"remove">;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        }>, z.ZodObject<{
            kind: z.ZodLiteral<"choose">;
            key: z.ZodString;
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            count: z.ZodNumber;
            options: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }, {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        }>]>, "many">>;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }>, "many">>;
} & {
    type: z.ZodLiteral<"event">;
}, "strip", z.ZodTypeAny, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    isArchived: boolean;
    pagesOrder: PageUid[];
    tagsUid: TagUid[];
    actions: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[];
    modes: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[];
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}, {
    type: "event";
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "EntityUid" | undefined;
    };
    originalUrl?: string | undefined;
    thumbnailUrl?: string | undefined;
    squareUrl?: string | undefined;
    closeupUrl?: string | undefined;
    dimensions?: {
        width: number;
        height: number;
    } | undefined;
    assetUids?: AssetUid[] | undefined;
    icon?: string | undefined;
    hue?: number | null | undefined;
    data?: Record<VariableUid, string | number | boolean | VariableChoiceUid[] | null> | undefined;
    isArchived?: boolean | undefined;
    pagesOrder?: PageUid[] | undefined;
    item?: {
        kind: "container";
        slots: number;
    } | {
        kind: "countable";
    } | undefined;
    displayName?: string | undefined;
    description?: string | undefined;
    tagsUid?: TagUid[] | undefined;
    sheetOverrides?: Record<DatasetUid, SheetUid> | undefined;
    artistCredit?: {
        artistUid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    } | undefined;
    actions?: {
        uid: string & {
            readonly __bypp_flavor?: "EntityActionUid" | undefined;
        };
        label: Record<string, string>;
        type?: "roll" | undefined;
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
    }[] | undefined;
    subtypeUid?: EntitySubtypeUid | undefined;
    modes?: {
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
        lists?: ({
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "add";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            kind: "remove";
        } | {
            options: (VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
            key: string;
            kind: "choose";
            count: number;
        })[] | undefined;
    }[] | undefined;
    stackOrder?: {
        spawnUid: string & {
            readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
        };
        modeUid: string & {
            readonly __bypp_flavor?: "EntityModeUid" | undefined;
        };
    }[] | undefined;
    synonyms?: string[] | undefined;
    shortcutRows?: {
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
                kind: "held";
                spawnUid: string & {
                    readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
                };
            };
        } | {
            kind: "item";
            spawnUid: string & {
                readonly __bypp_flavor?: "EntitySpawnUid" | undefined;
            };
        } | null)[];
    }[] | undefined;
}>]>;
type EntityV11 = z.infer<typeof EntityV11Schema>;

export { AbilityEntityV11Schema as A, type CharacterEntityV11 as C, type EntityBaseV11 as E, type GroupEntityV11 as G, ItemEntityV11Schema as I, NoteEntityV11Schema as N, type PlaceEntityV11 as P, StoryEntityV11Schema as S, CharacterEntityV11Schema as a, type CreatureEntityV11 as b, CreatureEntityV11Schema as c, EntityBaseV11Schema as d, type EntityV11 as e, EntityV11Schema as f, EventEntityV11Schema as g, GroupEntityV11Schema as h, PlaceEntityV11Schema as i };
