import { aJ as ArtistUid, A as AssetUid, T as TagUid, D as DialectUid, E as EntityUid, a2 as EntitySubtypeUid, V as VariableUid, b as VariableChoiceUid, P as PageUid, a as DatasetUid, S as SheetUid, aI as EntityActionUid, a0 as EntitySpawnUid, _ as EntityModeUid, j as DataTableRowUid, c as SceneUid, C as ChunkUid, R as RandomTableUid, W as WidgetUid, aK as DatasetCategoryUid, h as DataTableUid, i as DataTableColumnUid, d as RandomTableRowUid, e as TagCategoryUid, f as SceneMapUid, g as SceneBackgroundUid } from './scene.v2.schema-C15G1bIt.cjs';
import { z } from 'zod';

declare const BeyondPaperV38Schema: z.ZodObject<{
    version: z.ZodLiteral<38>;
    format: z.ZodLiteral<"bypp">;
    name: z.ZodString;
    exportedAt: z.ZodString;
    bundleVersion: z.ZodString;
    image: z.ZodOptional<z.ZodObject<{
        originalUrl: z.ZodOptional<z.ZodString>;
        thumbnailUrl: z.ZodOptional<z.ZodString>;
        squareUrl: z.ZodOptional<z.ZodString>;
        closeupUrl: z.ZodOptional<z.ZodString>;
    } & {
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
    } & {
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
    }, "strip", z.ZodTypeAny, {
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>>;
    license: z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>;
    licenseVersion: z.ZodLiteral<"4.0">;
    attribution: z.ZodObject<{
        authorName: z.ZodString;
        authorUrl: z.ZodOptional<z.ZodString>;
        sourceUrl: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        authorName: string;
        authorUrl?: string | undefined;
        sourceUrl?: string | undefined;
    }, {
        authorName: string;
        authorUrl?: string | undefined;
        sourceUrl?: string | undefined;
    }>;
    parentAttribution: z.ZodOptional<z.ZodObject<{
        bundleName: z.ZodString;
        authorName: z.ZodString;
        license: z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>;
        sourceUrl: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        authorName: string;
        license: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR";
        bundleName: string;
        sourceUrl?: string | undefined;
    }, {
        authorName: string;
        license: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR";
        bundleName: string;
        sourceUrl?: string | undefined;
    }>>;
    creatorLinks: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    credits: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    } & {
        role: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        role?: string | undefined;
    }, {
        name: string;
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        role?: string | undefined;
    }>, "many">>;
    artists: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<ArtistUid, z.ZodTypeDef, ArtistUid>;
        name: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }>, "many">>;
    requires: z.ZodDefault<z.ZodArray<z.ZodObject<{
        category: z.ZodString;
        uid: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        from: z.ZodOptional<z.ZodObject<{
            byppUrl: z.ZodEffects<z.ZodString, string, string>;
            bundleName: z.ZodOptional<z.ZodString>;
            bundleVersion: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            byppUrl: string;
            bundleVersion?: string | undefined;
            bundleName?: string | undefined;
        }, {
            byppUrl: string;
            bundleVersion?: string | undefined;
            bundleName?: string | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        uid: string;
        category: string;
        name?: string | undefined;
        from?: {
            byppUrl: string;
            bundleVersion?: string | undefined;
            bundleName?: string | undefined;
        } | undefined;
    }, {
        uid: string;
        category: string;
        name?: string | undefined;
        from?: {
            byppUrl: string;
            bundleVersion?: string | undefined;
            bundleName?: string | undefined;
        } | undefined;
    }>, "many">>;
    theme: z.ZodOptional<z.ZodObject<{
        slug: z.ZodOptional<z.ZodString>;
        elements: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
        tagStyles: z.ZodDefault<z.ZodArray<z.ZodObject<{
            tagUid: z.ZodType<TagUid, z.ZodTypeDef, TagUid>;
            style: z.ZodObject<{
                justifyContent: z.ZodOptional<z.ZodString>;
                alignItems: z.ZodOptional<z.ZodString>;
                flexDirection: z.ZodOptional<z.ZodString>;
                lineHeight: z.ZodOptional<z.ZodNumber>;
                fontFamilyId: z.ZodOptional<z.ZodString>;
                fontScale: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                paddingTop: z.ZodOptional<z.ZodNumber>;
                paddingRight: z.ZodOptional<z.ZodNumber>;
                paddingBottom: z.ZodOptional<z.ZodNumber>;
                paddingLeft: z.ZodOptional<z.ZodNumber>;
                borderStyle: z.ZodOptional<z.ZodString>;
                borderColor: z.ZodOptional<z.ZodString>;
                borderRadius: z.ZodOptional<z.ZodString>;
                background: z.ZodOptional<z.ZodObject<{
                    assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                    objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
                }, "strip", z.ZodTypeAny, {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                }, {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                }>>;
                rotation: z.ZodOptional<z.ZodNumber>;
                fontWeight: z.ZodOptional<z.ZodString>;
                fontStyle: z.ZodOptional<z.ZodString>;
                marginTop: z.ZodOptional<z.ZodNumber>;
                marginRight: z.ZodOptional<z.ZodNumber>;
                marginBottom: z.ZodOptional<z.ZodNumber>;
                marginLeft: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                textDecoration: z.ZodOptional<z.ZodString>;
                backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
            } & {
                margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
                padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
                borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            }, "strip", z.ZodTypeAny, {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            }, {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            }>;
        }, "strip", z.ZodTypeAny, {
            style: {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            };
            tagUid: string & {
                readonly __bypp_flavor?: "TagUid" | undefined;
            };
        }, {
            style: {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            };
            tagUid: string & {
                readonly __bypp_flavor?: "TagUid" | undefined;
            };
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        elements: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>;
        tagStyles: {
            style: {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            };
            tagUid: string & {
                readonly __bypp_flavor?: "TagUid" | undefined;
            };
        }[];
        slug?: string | undefined;
    }, {
        slug?: string | undefined;
        elements?: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }> | undefined;
        tagStyles?: {
            style: {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            };
            tagUid: string & {
                readonly __bypp_flavor?: "TagUid" | undefined;
            };
        }[] | undefined;
    }>>;
    dialects: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<DialectUid, z.ZodTypeDef, DialectUid>;
        name: z.ZodString;
        fontFamily: z.ZodOptional<z.ZodString>;
        order: z.ZodOptional<z.ZodNumber>;
        spokenByEntitiesUids: z.ZodDefault<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DialectUid" | undefined;
        };
        spokenByEntitiesUids: EntityUid[];
        fontFamily?: string | undefined;
        order?: number | undefined;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DialectUid" | undefined;
        };
        fontFamily?: string | undefined;
        order?: number | undefined;
        spokenByEntitiesUids?: EntityUid[] | undefined;
    }>, "many">>;
    entitySubtypes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>;
        name: z.ZodRecord<z.ZodString, z.ZodString>;
        baseType: z.ZodEnum<["character", "creature", "place", "group", "item", "ability", "event", "story", "note"]>;
        icon: z.ZodOptional<z.ZodString>;
        help: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "EntitySubtypeUid" | undefined;
        };
        baseType: "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story";
        icon?: string | undefined;
        help?: Record<string, string> | undefined;
    }, {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "EntitySubtypeUid" | undefined;
        };
        baseType: "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story";
        icon?: string | undefined;
        help?: Record<string, string> | undefined;
    }>, "many">>;
    entities: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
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
        }[] | undefined;
    }>]>, "many">>;
    entitySpawns: z.ZodDefault<z.ZodArray<z.ZodObject<{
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
    } & {
        choices: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>]>, "many">>>;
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
        activeModes?: EntityModeUid[] | undefined;
        choices?: Record<string, (VariableChoiceUid | DataTableRowUid)[]> | undefined;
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
        activeModes?: EntityModeUid[] | undefined;
        choices?: Record<string, (VariableChoiceUid | DataTableRowUid)[]> | undefined;
    }>, "many">>;
    pages: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        uid: z.ZodType<PageUid, z.ZodTypeDef, PageUid>;
    } & {
        name: z.ZodString;
    } & {
        type: z.ZodLiteral<"standard">;
        chunksOrder: z.ZodArray<z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>, "many">;
    }, "strip", z.ZodTypeAny, {
        type: "standard";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        chunksOrder: ChunkUid[];
    }, {
        type: "standard";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        chunksOrder: ChunkUid[];
    }>, z.ZodObject<{
        uid: z.ZodType<PageUid, z.ZodTypeDef, PageUid>;
        type: z.ZodLiteral<"entity">;
        entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    }, "strip", z.ZodTypeAny, {
        type: "entity";
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
    }, {
        type: "entity";
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
    }>]>, "many">>;
    chunks: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
        name: z.ZodOptional<z.ZodString>;
        blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
        headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
    } & {
        type: z.ZodLiteral<"text">;
        content: z.ZodString;
        mentionedEntitiesUids: z.ZodOptional<z.ZodArray<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>, "many">>;
        wrappedInEntityUid: z.ZodOptional<z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>>;
    }, "strip", z.ZodTypeAny, {
        type: "text";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        mentionedEntitiesUids?: EntityUid[] | undefined;
        wrappedInEntityUid?: EntityUid | undefined;
    }, {
        type: "text";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        mentionedEntitiesUids?: EntityUid[] | undefined;
        wrappedInEntityUid?: EntityUid | undefined;
    }>, z.ZodObject<{
        uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
        name: z.ZodOptional<z.ZodString>;
        blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
        headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
    } & {
        type: z.ZodLiteral<"gallery">;
        assetUids: z.ZodDefault<z.ZodArray<z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>, "many">>;
    }, "strip", z.ZodTypeAny, {
        type: "gallery";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        assetUids: AssetUid[];
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
    }, {
        type: "gallery";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        assetUids?: AssetUid[] | undefined;
    }>, z.ZodObject<{
        uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
        name: z.ZodOptional<z.ZodString>;
        blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
        headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
    } & {
        type: z.ZodLiteral<"random">;
        randomTableUid: z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>;
        folded: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        type: "random";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        randomTableUid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        folded?: boolean | undefined;
    }, {
        type: "random";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        randomTableUid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        folded?: boolean | undefined;
    }>, z.ZodObject<{
        uid: z.ZodType<ChunkUid, z.ZodTypeDef, ChunkUid>;
        name: z.ZodOptional<z.ZodString>;
        blockStyle: z.ZodOptional<z.ZodEnum<["gm-tips", "more-info", "warning", "quote", "note", "tip", "info", "rule"]>>;
        headingLevel: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>>;
        headingMode: z.ZodOptional<z.ZodEnum<["inside", "outside"]>>;
    } & {
        type: z.ZodLiteral<"markdown">;
        content: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "markdown";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
    }, {
        type: "markdown";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
    }>]>, "many">>;
    datasets: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>;
    } & {
        name: z.ZodString;
    } & {
        weight: z.ZodOptional<z.ZodNumber>;
        targets: z.ZodDefault<z.ZodArray<z.ZodUnion<[z.ZodEnum<["character", "creature", "place", "group", "item", "ability", "event", "story", "note"]>, z.ZodType<TagUid, z.ZodTypeDef, TagUid>]>, "many">>;
        targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
        sheetUid: z.ZodOptional<z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>;
    } & {
        targetsSubtypes: z.ZodDefault<z.ZodArray<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>, "many">>;
    } & {
        icon: z.ZodOptional<z.ZodString>;
    } & {
        adminOnly: z.ZodOptional<z.ZodBoolean>;
    } & {
        laneWidgetUids: z.ZodOptional<z.ZodArray<z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>, "many">>;
    } & {
        onlyIf: z.ZodOptional<z.ZodArray<z.ZodObject<{
            variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
            values: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>]>, "many">;
        }, "strip", z.ZodTypeAny, {
            values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }, {
            values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }>, "many">>;
    } & {
        categories: z.ZodOptional<z.ZodArray<z.ZodObject<{
            uid: z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>;
            name: z.ZodString;
            icon: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            name: string;
            uid: string & {
                readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
            };
            icon: string;
        }, {
            name: string;
            uid: string & {
                readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
            };
            icon: string;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetUid" | undefined;
        };
        targets: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[];
        targetsSubtypes: EntitySubtypeUid[];
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        targetTagsGroup?: "every" | "some" | undefined;
        sheetUid?: SheetUid | undefined;
        laneWidgetUids?: WidgetUid[] | undefined;
        onlyIf?: {
            values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        categories?: {
            name: string;
            uid: string & {
                readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
            };
            icon: string;
        }[] | undefined;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetUid" | undefined;
        };
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        targets?: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[] | undefined;
        targetTagsGroup?: "every" | "some" | undefined;
        sheetUid?: SheetUid | undefined;
        targetsSubtypes?: EntitySubtypeUid[] | undefined;
        laneWidgetUids?: WidgetUid[] | undefined;
        onlyIf?: {
            values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        categories?: {
            name: string;
            uid: string & {
                readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
            };
            icon: string;
        }[] | undefined;
    }>, "many">>;
    variables: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<{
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
        gameDisplay?: {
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
        } | undefined;
        refresh?: string | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
        gameDisplay?: {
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
        } | undefined;
        refresh?: string | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    }>, z.ZodObject<Omit<{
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
        gameDisplay?: {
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
        } | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
        gameDisplay?: {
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
        } | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        name: z.ZodString;
        datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
        isMandatory: z.ZodOptional<z.ZodBoolean>;
        isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
        type: z.ZodLiteral<"roll">;
        diceFormula: z.ZodOptional<z.ZodString>;
        depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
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
        icon: z.ZodOptional<z.ZodString>;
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
        label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    }, "icon"> & {
        categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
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
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    }>]>, "many">>;
    widgets: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"empty">;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "empty";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "empty";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"bigNumber">;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
        unit: z.ZodOptional<z.ZodString>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "bigNumber";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "bigNumber";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"plainText">;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "plainText";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "plainText";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"toggle">;
        toggleIconType: z.ZodOptional<z.ZodString>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "toggle";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        toggleIconType?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "toggle";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        toggleIconType?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"bulletList">;
        listVisibility: z.ZodOptional<z.ZodString>;
        listStyleBulletBreakline: z.ZodOptional<z.ZodBoolean>;
        listStyleBulletType: z.ZodOptional<z.ZodString>;
        listStyleBulletGap: z.ZodOptional<z.ZodNumber>;
        listStyleBulletIconGap: z.ZodOptional<z.ZodNumber>;
        listOptionStyle: z.ZodOptional<z.ZodString>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "bulletList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listStyleBulletBreakline?: boolean | undefined;
        listStyleBulletType?: string | undefined;
        listStyleBulletGap?: number | undefined;
        listStyleBulletIconGap?: number | undefined;
        listOptionStyle?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "bulletList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listStyleBulletBreakline?: boolean | undefined;
        listStyleBulletType?: string | undefined;
        listStyleBulletGap?: number | undefined;
        listStyleBulletIconGap?: number | undefined;
        listOptionStyle?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"inlineList">;
        listStyleTextSeparator: z.ZodOptional<z.ZodString>;
        listVisibility: z.ZodOptional<z.ZodString>;
        listOptionStyle: z.ZodOptional<z.ZodString>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "inlineList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listOptionStyle?: string | undefined;
        listStyleTextSeparator?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "inlineList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listOptionStyle?: string | undefined;
        listStyleTextSeparator?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"pips">;
        icon: z.ZodOptional<z.ZodString>;
        gapX: z.ZodOptional<z.ZodNumber>;
        gapY: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
        layout: z.ZodOptional<z.ZodEnum<["wrap", "path"]>>;
        curve: z.ZodOptional<z.ZodNumber>;
        startAngle: z.ZodOptional<z.ZodNumber>;
        closed: z.ZodOptional<z.ZodBoolean>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "pips";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        max?: number | undefined;
        icon?: string | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        layout?: "path" | "wrap" | undefined;
        curve?: number | undefined;
        startAngle?: number | undefined;
        closed?: boolean | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "pips";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        max?: number | undefined;
        icon?: string | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        layout?: "path" | "wrap" | undefined;
        curve?: number | undefined;
        startAngle?: number | undefined;
        closed?: boolean | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"bar">;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        maxVariable: z.ZodOptional<z.ZodNullable<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>>;
        unit: z.ZodOptional<z.ZodString>;
        orientation: z.ZodOptional<z.ZodEnum<["ltr", "rtl", "ttb", "btt"]>>;
        barColor: z.ZodOptional<z.ZodString>;
        bgColor: z.ZodOptional<z.ZodString>;
        showValue: z.ZodOptional<z.ZodBoolean>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "bar";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        orientation?: "ltr" | "rtl" | "ttb" | "btt" | undefined;
        barColor?: string | undefined;
        bgColor?: string | undefined;
        showValue?: boolean | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "bar";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        orientation?: "ltr" | "rtl" | "ttb" | "btt" | undefined;
        barColor?: string | undefined;
        bgColor?: string | undefined;
        showValue?: boolean | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"entityImage">;
        formatSlug: z.ZodOptional<z.ZodEnum<["original", "thumbnail", "square", "closeup"]>>;
        objectFit: z.ZodOptional<z.ZodEnum<["contain", "cover", "fill", "none", "scale-down"]>>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "entityImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
        formatSlug?: "square" | "original" | "thumbnail" | "closeup" | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "entityImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
        formatSlug?: "square" | "original" | "thumbnail" | "closeup" | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"wheel">;
        readingPosition: z.ZodOptional<z.ZodString>;
        labelOrientation: z.ZodOptional<z.ZodString>;
        radius: z.ZodOptional<z.ZodNumber>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "wheel";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        readingPosition?: string | undefined;
        labelOrientation?: string | undefined;
        radius?: number | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "wheel";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        readingPosition?: string | undefined;
        labelOrientation?: string | undefined;
        radius?: number | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
        type: z.ZodLiteral<"actionRoll">;
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "actionRoll";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "actionRoll";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>;
        name: z.ZodString;
        area: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>>;
        position: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            left: z.ZodNumber;
            top: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            left: number;
            top: number;
        }, {
            left: number;
            top: number;
        }>>>;
        variableUid: z.ZodOptional<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>>;
        type: z.ZodLiteral<"entityGrid">;
        gapX: z.ZodOptional<z.ZodNumber>;
        gapY: z.ZodOptional<z.ZodNumber>;
        imageWidth: z.ZodOptional<z.ZodNumber>;
    } & {
        style: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
            rotation: z.ZodOptional<z.ZodNumber>;
            fontWeight: z.ZodOptional<z.ZodString>;
            fontStyle: z.ZodOptional<z.ZodString>;
            marginTop: z.ZodOptional<z.ZodNumber>;
            marginRight: z.ZodOptional<z.ZodNumber>;
            marginBottom: z.ZodOptional<z.ZodNumber>;
            marginLeft: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            textDecoration: z.ZodOptional<z.ZodString>;
            backgroundRepeat: z.ZodOptional<z.ZodBoolean>;
        } & {
            margin: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            padding: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
            borderWidth: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodEffects<z.ZodArray<z.ZodNumber, "many">, number[], number[]>]>>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>>>;
    } & {
        actionsVariablesUids: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    } & {
        lane: z.ZodOptional<z.ZodObject<{
            index: z.ZodNumber;
            weight: z.ZodNumber;
            audience: z.ZodOptional<z.ZodString>;
            grow: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }, {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        type: "entityGrid";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        imageWidth?: number | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }, {
        type: "entityGrid";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        imageWidth?: number | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    }>]>, "many">>;
    sheets: z.ZodDefault<z.ZodArray<z.ZodObject<Omit<{
        uid: z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>;
        name: z.ZodOptional<z.ZodString>;
        widgetUids: z.ZodDefault<z.ZodArray<z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>, "many">>;
        compatibleDatasetUid: z.ZodOptional<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>>;
        styles: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodOptional<z.ZodNullable<z.ZodObject<{
            justifyContent: z.ZodOptional<z.ZodString>;
            alignItems: z.ZodOptional<z.ZodString>;
            flexDirection: z.ZodOptional<z.ZodString>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            fontFamilyId: z.ZodOptional<z.ZodString>;
            fontScale: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            paddingTop: z.ZodOptional<z.ZodNumber>;
            paddingRight: z.ZodOptional<z.ZodNumber>;
            paddingBottom: z.ZodOptional<z.ZodNumber>;
            paddingLeft: z.ZodOptional<z.ZodNumber>;
            borderWidth: z.ZodOptional<z.ZodNumber>;
            borderStyle: z.ZodOptional<z.ZodString>;
            borderColor: z.ZodOptional<z.ZodString>;
            borderRadius: z.ZodOptional<z.ZodString>;
            background: z.ZodOptional<z.ZodObject<{
                assetUid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
                objectFit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none", "scale-down"]>>;
            }, "strip", z.ZodTypeAny, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }, {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            }>>;
        } & {
            rotation: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
        }, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
        }>>>>>;
    } & {
        originalUrl: z.ZodOptional<z.ZodString>;
        thumbnailUrl: z.ZodOptional<z.ZodString>;
        squareUrl: z.ZodOptional<z.ZodString>;
        closeupUrl: z.ZodOptional<z.ZodString>;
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
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    } & {
        height: z.ZodOptional<z.ZodNumber>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "SheetUid" | undefined;
        };
        widgetUids: WidgetUid[];
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        name?: string | undefined;
        height?: number | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        compatibleDatasetUid?: DatasetUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        styles?: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
        } | null | undefined> | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "SheetUid" | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        name?: string | undefined;
        height?: number | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        widgetUids?: WidgetUid[] | undefined;
        compatibleDatasetUid?: DatasetUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        styles?: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
        } | null | undefined> | undefined;
    }>, "many">>;
    dataTables: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>;
    } & {
        name: z.ZodRecord<z.ZodString, z.ZodString>;
    } & {
        icon: z.ZodOptional<z.ZodString>;
        weight: z.ZodOptional<z.ZodNumber>;
        adminOnly: z.ZodOptional<z.ZodBoolean>;
        sourceUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
        columns: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"number">;
            defaultNumber: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            type: "number";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultNumber?: number | undefined;
        }, {
            type: "number";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultNumber?: number | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"text">;
            maxChars: z.ZodOptional<z.ZodNumber>;
            defaultValue: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "text";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: string | undefined;
            maxChars?: number | undefined;
        }, {
            type: "text";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: string | undefined;
            maxChars?: number | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"boolean">;
            defaultBoolean: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            type: "boolean";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultBoolean?: boolean | undefined;
        }, {
            type: "boolean";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultBoolean?: boolean | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
            type: z.ZodLiteral<"choice">;
            isMultiple: z.ZodOptional<z.ZodBoolean>;
            hasNumericValue: z.ZodOptional<z.ZodBoolean>;
            hasIcon: z.ZodOptional<z.ZodBoolean>;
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
        }, "strip", z.ZodTypeAny, {
            type: "choice";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            options?: {
                uid: string & {
                    readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
                };
                label: Record<string, string>;
                value?: number | undefined;
                icon?: string | undefined;
            }[] | undefined;
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            hasNumericValue?: boolean | undefined;
            hasIcon?: boolean | undefined;
        }, {
            type: "choice";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            options?: {
                uid: string & {
                    readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
                };
                label: Record<string, string>;
                value?: number | undefined;
                icon?: string | undefined;
            }[] | undefined;
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            hasNumericValue?: boolean | undefined;
            hasIcon?: boolean | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"icon">;
            defaultIcon: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "icon";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultIcon?: string | undefined;
        }, {
            type: "icon";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultIcon?: string | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"translatableText">;
            defaultValue: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            type: "translatableText";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: Record<string, string> | undefined;
        }, {
            type: "translatableText";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: Record<string, string> | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"dataTableRef">;
            dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
            labelColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
            valueColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
            iconColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
            isMultiple: z.ZodOptional<z.ZodBoolean>;
            defaultRowUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, "many">>;
        }, "strip", z.ZodTypeAny, {
            type: "dataTableRef";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            labelColumnUid?: DataTableColumnUid | undefined;
            valueColumnUid?: DataTableColumnUid | undefined;
            iconColumnUid?: DataTableColumnUid | undefined;
            defaultRowUids?: DataTableRowUid[] | undefined;
        }, {
            type: "dataTableRef";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            labelColumnUid?: DataTableColumnUid | undefined;
            valueColumnUid?: DataTableColumnUid | undefined;
            iconColumnUid?: DataTableColumnUid | undefined;
            defaultRowUids?: DataTableRowUid[] | undefined;
        }>, z.ZodObject<{
            uid: z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>;
            label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            icon: z.ZodOptional<z.ZodString>;
            isMandatory: z.ZodOptional<z.ZodBoolean>;
        } & {
            type: z.ZodLiteral<"dataTableLookup">;
            sourceColumnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
            dataTableUid: z.ZodOptional<z.ZodType<DataTableUid, z.ZodTypeDef, DataTableUid>>;
            columnUid: z.ZodOptional<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>>;
            chainedLabelColumnUids: z.ZodOptional<z.ZodArray<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, "many">>;
            multiAggregator: z.ZodOptional<z.ZodEnum<["concat", "sum", "avg", "min", "max"]>>;
            multiSeparator: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "dataTableLookup";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            sourceColumnUid?: DataTableColumnUid | undefined;
            columnUid?: DataTableColumnUid | undefined;
            chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
            multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
            multiSeparator?: string | undefined;
        }, {
            type: "dataTableLookup";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            sourceColumnUid?: DataTableColumnUid | undefined;
            columnUid?: DataTableColumnUid | undefined;
            chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
            multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
            multiSeparator?: string | undefined;
        }>]>, "many">>;
        rows: z.ZodDefault<z.ZodArray<z.ZodObject<{
            uid: z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>;
            data: z.ZodOptional<z.ZodRecord<z.ZodType<DataTableColumnUid, z.ZodTypeDef, DataTableColumnUid>, z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodBoolean, z.ZodArray<z.ZodString, "many">, z.ZodRecord<z.ZodString, z.ZodString>, z.ZodNull]>>>;
        }, "strip", z.ZodTypeAny, {
            uid: string & {
                readonly __bypp_flavor?: "DataTableRowUid" | undefined;
            };
            data?: Record<DataTableColumnUid, string | number | boolean | string[] | Record<string, string> | null> | undefined;
        }, {
            uid: string & {
                readonly __bypp_flavor?: "DataTableRowUid" | undefined;
            };
            data?: Record<DataTableColumnUid, string | number | boolean | string[] | Record<string, string> | null> | undefined;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "DataTableUid" | undefined;
        };
        columns: ({
            type: "number";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultNumber?: number | undefined;
        } | {
            type: "text";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: string | undefined;
            maxChars?: number | undefined;
        } | {
            type: "boolean";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultBoolean?: boolean | undefined;
        } | {
            type: "icon";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultIcon?: string | undefined;
        } | {
            type: "translatableText";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: Record<string, string> | undefined;
        } | {
            type: "dataTableRef";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            labelColumnUid?: DataTableColumnUid | undefined;
            valueColumnUid?: DataTableColumnUid | undefined;
            iconColumnUid?: DataTableColumnUid | undefined;
            defaultRowUids?: DataTableRowUid[] | undefined;
        } | {
            type: "dataTableLookup";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            sourceColumnUid?: DataTableColumnUid | undefined;
            columnUid?: DataTableColumnUid | undefined;
            chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
            multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
            multiSeparator?: string | undefined;
        } | {
            type: "choice";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            options?: {
                uid: string & {
                    readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
                };
                label: Record<string, string>;
                value?: number | undefined;
                icon?: string | undefined;
            }[] | undefined;
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            hasNumericValue?: boolean | undefined;
            hasIcon?: boolean | undefined;
        })[];
        rows: {
            uid: string & {
                readonly __bypp_flavor?: "DataTableRowUid" | undefined;
            };
            data?: Record<DataTableColumnUid, string | number | boolean | string[] | Record<string, string> | null> | undefined;
        }[];
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        sourceUid?: DataTableUid | undefined;
    }, {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "DataTableUid" | undefined;
        };
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        sourceUid?: DataTableUid | undefined;
        columns?: ({
            type: "number";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultNumber?: number | undefined;
        } | {
            type: "text";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: string | undefined;
            maxChars?: number | undefined;
        } | {
            type: "boolean";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultBoolean?: boolean | undefined;
        } | {
            type: "icon";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultIcon?: string | undefined;
        } | {
            type: "translatableText";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: Record<string, string> | undefined;
        } | {
            type: "dataTableRef";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            labelColumnUid?: DataTableColumnUid | undefined;
            valueColumnUid?: DataTableColumnUid | undefined;
            iconColumnUid?: DataTableColumnUid | undefined;
            defaultRowUids?: DataTableRowUid[] | undefined;
        } | {
            type: "dataTableLookup";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            sourceColumnUid?: DataTableColumnUid | undefined;
            columnUid?: DataTableColumnUid | undefined;
            chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
            multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
            multiSeparator?: string | undefined;
        } | {
            type: "choice";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            options?: {
                uid: string & {
                    readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
                };
                label: Record<string, string>;
                value?: number | undefined;
                icon?: string | undefined;
            }[] | undefined;
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            hasNumericValue?: boolean | undefined;
            hasIcon?: boolean | undefined;
        })[] | undefined;
        rows?: {
            uid: string & {
                readonly __bypp_flavor?: "DataTableRowUid" | undefined;
            };
            data?: Record<DataTableColumnUid, string | number | boolean | string[] | Record<string, string> | null> | undefined;
        }[] | undefined;
    }>, "many">>;
    randomTables: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>;
        title: z.ZodString;
        rows: z.ZodDefault<z.ZodArray<z.ZodObject<{
            uid: z.ZodType<RandomTableRowUid, z.ZodTypeDef, RandomTableRowUid>;
            range: z.ZodDefault<z.ZodNumber>;
            content: z.ZodString;
            randomTableRefs: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<RandomTableUid, z.ZodTypeDef, RandomTableUid>>>;
        }, "strip", z.ZodTypeAny, {
            uid: string & {
                readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
            };
            content: string;
            range: number;
            randomTableRefs?: Record<string, RandomTableUid> | undefined;
        }, {
            uid: string & {
                readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
            };
            content: string;
            range?: number | undefined;
            randomTableRefs?: Record<string, RandomTableUid> | undefined;
        }>, "many">>;
        diceFormula: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        rows: {
            uid: string & {
                readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
            };
            content: string;
            range: number;
            randomTableRefs?: Record<string, RandomTableUid> | undefined;
        }[];
        title: string;
        diceFormula?: string | undefined;
    }, {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        title: string;
        diceFormula?: string | undefined;
        rows?: {
            uid: string & {
                readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
            };
            content: string;
            range?: number | undefined;
            randomTableRefs?: Record<string, RandomTableUid> | undefined;
        }[] | undefined;
    }>, "many">>;
    tags: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<TagUid, z.ZodTypeDef, TagUid>;
    } & {
        name: z.ZodString;
    } & {
        categoryUid: z.ZodOptional<z.ZodType<TagCategoryUid, z.ZodTypeDef, TagCategoryUid>>;
        useAsFolder: z.ZodDefault<z.ZodBoolean>;
    } & {
        icon: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagUid" | undefined;
        };
        useAsFolder: boolean;
        icon?: string | undefined;
        categoryUid?: TagCategoryUid | undefined;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagUid" | undefined;
        };
        icon?: string | undefined;
        categoryUid?: TagCategoryUid | undefined;
        useAsFolder?: boolean | undefined;
    }>, "many">>;
    tagCategories: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<TagCategoryUid, z.ZodTypeDef, TagCategoryUid>;
    } & {
        name: z.ZodString;
    } & {
        icon: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagCategoryUid" | undefined;
        };
        icon?: string | undefined;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagCategoryUid" | undefined;
        };
        icon?: string | undefined;
    }>, "many">>;
    scenes: z.ZodDefault<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<SceneUid, z.ZodTypeDef, SceneUid>;
    } & {
        name: z.ZodString;
    } & {
        mapUid: z.ZodOptional<z.ZodType<SceneMapUid, z.ZodTypeDef, SceneMapUid>>;
        backgroundUid: z.ZodOptional<z.ZodType<SceneBackgroundUid, z.ZodTypeDef, SceneBackgroundUid>>;
        lightPositionX: z.ZodOptional<z.ZodNumber>;
        lightPositionY: z.ZodOptional<z.ZodNumber>;
        lightPositionZ: z.ZodOptional<z.ZodNumber>;
        lightIntensity: z.ZodOptional<z.ZodNumber>;
        lightColor: z.ZodOptional<z.ZodString>;
        useCustomLightPosition: z.ZodOptional<z.ZodBoolean>;
        indoorLight: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneUid" | undefined;
        };
        mapUid?: SceneMapUid | undefined;
        backgroundUid?: SceneBackgroundUid | undefined;
        lightPositionX?: number | undefined;
        lightPositionY?: number | undefined;
        lightPositionZ?: number | undefined;
        lightIntensity?: number | undefined;
        lightColor?: string | undefined;
        useCustomLightPosition?: boolean | undefined;
        indoorLight?: boolean | undefined;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneUid" | undefined;
        };
        mapUid?: SceneMapUid | undefined;
        backgroundUid?: SceneBackgroundUid | undefined;
        lightPositionX?: number | undefined;
        lightPositionY?: number | undefined;
        lightPositionZ?: number | undefined;
        lightIntensity?: number | undefined;
        lightColor?: string | undefined;
        useCustomLightPosition?: boolean | undefined;
        indoorLight?: boolean | undefined;
    }>, "many">>;
    sceneMaps: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<{
        uid: z.ZodType<SceneMapUid, z.ZodTypeDef, SceneMapUid>;
    } & {
        name: z.ZodString;
    } & {
        grid: z.ZodObject<{
            type: z.ZodEnum<["square", "hexv", "hexh"]>;
            size: z.ZodNumber;
            sizeInUnit: z.ZodNumber;
            measureUnit: z.ZodString;
            lineWidth: z.ZodNumber;
            color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            offset: z.ZodObject<{
                x: z.ZodNumber;
                z: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                x: number;
                z: number;
            }, {
                x: number;
                z: number;
            }>;
        }, "strip", z.ZodTypeAny, {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        }, {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        }>;
        sourceFormat: z.ZodOptional<z.ZodString>;
    } & {
        originalUrl: z.ZodOptional<z.ZodString>;
        thumbnailUrl: z.ZodOptional<z.ZodString>;
        squareUrl: z.ZodOptional<z.ZodString>;
        closeupUrl: z.ZodOptional<z.ZodString>;
    } & {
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
    } & {
        type: z.ZodLiteral<"customImage">;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    }, {
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<SceneMapUid, z.ZodTypeDef, SceneMapUid>;
    } & {
        name: z.ZodString;
    } & {
        grid: z.ZodObject<{
            type: z.ZodEnum<["square", "hexv", "hexh"]>;
            size: z.ZodNumber;
            sizeInUnit: z.ZodNumber;
            measureUnit: z.ZodString;
            lineWidth: z.ZodNumber;
            color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            offset: z.ZodObject<{
                x: z.ZodNumber;
                z: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                x: number;
                z: number;
            }, {
                x: number;
                z: number;
            }>;
        }, "strip", z.ZodTypeAny, {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        }, {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        }>;
        sourceFormat: z.ZodOptional<z.ZodString>;
    } & {
        videoUrl: z.ZodOptional<z.ZodString>;
        videoDimensions: z.ZodOptional<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>;
    } & {
        type: z.ZodLiteral<"customVideo">;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    }, {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    }>]>, "many">>;
    sceneBackgrounds: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<{
        uid: z.ZodType<SceneBackgroundUid, z.ZodTypeDef, SceneBackgroundUid>;
    } & {
        name: z.ZodString;
    } & {
        opacity: z.ZodOptional<z.ZodNumber>;
    } & {
        originalUrl: z.ZodOptional<z.ZodString>;
        thumbnailUrl: z.ZodOptional<z.ZodString>;
        squareUrl: z.ZodOptional<z.ZodString>;
        closeupUrl: z.ZodOptional<z.ZodString>;
    } & {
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
    } & {
        type: z.ZodLiteral<"customImage">;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<SceneBackgroundUid, z.ZodTypeDef, SceneBackgroundUid>;
    } & {
        name: z.ZodString;
    } & {
        opacity: z.ZodOptional<z.ZodNumber>;
    } & {
        videoUrl: z.ZodOptional<z.ZodString>;
        videoDimensions: z.ZodOptional<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>;
    } & {
        type: z.ZodLiteral<"customVideo">;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>]>, "many">>;
    assets: z.ZodDefault<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<{
        uid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
    } & {
        name: z.ZodString;
    } & {
        originalUrl: z.ZodOptional<z.ZodString>;
        thumbnailUrl: z.ZodOptional<z.ZodString>;
        squareUrl: z.ZodOptional<z.ZodString>;
        closeupUrl: z.ZodOptional<z.ZodString>;
    } & {
        type: z.ZodLiteral<"image">;
        dimensions: z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "image";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "image";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
    } & {
        name: z.ZodString;
    } & {
        videoUrl: z.ZodOptional<z.ZodString>;
        videoDimensions: z.ZodOptional<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>>;
    } & {
        type: z.ZodLiteral<"video">;
        dimensions: z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            width: number;
            height: number;
        }, {
            width: number;
            height: number;
        }>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "video";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "video";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
    } & {
        name: z.ZodString;
    } & {
        audioUrl: z.ZodOptional<z.ZodString>;
        audioDurationSeconds: z.ZodOptional<z.ZodNumber>;
        audioExt: z.ZodOptional<z.ZodString>;
    } & {
        type: z.ZodLiteral<"audio">;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "audio";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        audioUrl?: string | undefined;
        audioDurationSeconds?: number | undefined;
        audioExt?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "audio";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        audioUrl?: string | undefined;
        audioDurationSeconds?: number | undefined;
        audioExt?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
    } & {
        name: z.ZodString;
    } & {
        type: z.ZodLiteral<"audio-external">;
        provider: z.ZodString;
        externalId: z.ZodString;
        thumbnailUrl: z.ZodOptional<z.ZodString>;
        durationSeconds: z.ZodOptional<z.ZodNumber>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "audio-external";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        provider: string;
        externalId: string;
        thumbnailUrl?: string | undefined;
        durationSeconds?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "audio-external";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        provider: string;
        externalId: string;
        thumbnailUrl?: string | undefined;
        durationSeconds?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>, z.ZodObject<Omit<{
        uid: z.ZodType<AssetUid, z.ZodTypeDef, AssetUid>;
    } & {
        name: z.ZodString;
    } & {
        type: z.ZodLiteral<"entity">;
        entityUid: z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>;
    } & {
        credit: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            license: z.ZodOptional<z.ZodEnum<["CC0", "CC-BY", "CC-BY-SA", "CC-BY-NC", "CC-BY-NC-SA", "CC-BY-ND", "CC-BY-NC-ND", "ARR"]>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }, {
            name: string;
            url?: string | undefined;
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        }>>;
    }, "credit"> & {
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
    }, "strip", z.ZodTypeAny, {
        type: "entity";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }, {
        type: "entity";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    }>]>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    license: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR";
    version: 38;
    format: "bypp";
    exportedAt: string;
    bundleVersion: string;
    licenseVersion: "4.0";
    attribution: {
        authorName: string;
        authorUrl?: string | undefined;
        sourceUrl?: string | undefined;
    };
    dialects: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DialectUid" | undefined;
        };
        spokenByEntitiesUids: EntityUid[];
        fontFamily?: string | undefined;
        order?: number | undefined;
    }[];
    entities: ({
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    })[];
    pages: ({
        type: "standard";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        chunksOrder: ChunkUid[];
    } | {
        type: "entity";
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
    })[];
    chunks: ({
        type: "gallery";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        assetUids: AssetUid[];
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
    } | {
        type: "random";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        randomTableUid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        folded?: boolean | undefined;
    } | {
        type: "text";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        mentionedEntitiesUids?: EntityUid[] | undefined;
        wrappedInEntityUid?: EntityUid | undefined;
    } | {
        type: "markdown";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
    })[];
    datasets: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetUid" | undefined;
        };
        targets: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[];
        targetsSubtypes: EntitySubtypeUid[];
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        targetTagsGroup?: "every" | "some" | undefined;
        sheetUid?: SheetUid | undefined;
        laneWidgetUids?: WidgetUid[] | undefined;
        onlyIf?: {
            values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        categories?: {
            name: string;
            uid: string & {
                readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
            };
            icon: string;
        }[] | undefined;
    }[];
    variables: ({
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
        gameDisplay?: {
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
        } | undefined;
        refresh?: string | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    } | {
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
    } | {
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
    } | {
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
    } | {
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
        gameDisplay?: {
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
        } | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    } | {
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
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    })[];
    widgets: ({
        type: "pips";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        max?: number | undefined;
        icon?: string | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        layout?: "path" | "wrap" | undefined;
        curve?: number | undefined;
        startAngle?: number | undefined;
        closed?: boolean | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "actionRoll";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "entityGrid";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        imageWidth?: number | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "empty";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "bigNumber";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "plainText";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "toggle";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        toggleIconType?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "bulletList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listStyleBulletBreakline?: boolean | undefined;
        listStyleBulletType?: string | undefined;
        listStyleBulletGap?: number | undefined;
        listStyleBulletIconGap?: number | undefined;
        listOptionStyle?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "inlineList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listOptionStyle?: string | undefined;
        listStyleTextSeparator?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "bar";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        orientation?: "ltr" | "rtl" | "ttb" | "btt" | undefined;
        barColor?: string | undefined;
        bgColor?: string | undefined;
        showValue?: boolean | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "entityImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
        formatSlug?: "square" | "original" | "thumbnail" | "closeup" | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "wheel";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        readingPosition?: string | undefined;
        labelOrientation?: string | undefined;
        radius?: number | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    })[];
    sheets: {
        uid: string & {
            readonly __bypp_flavor?: "SheetUid" | undefined;
        };
        widgetUids: WidgetUid[];
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        name?: string | undefined;
        height?: number | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        compatibleDatasetUid?: DatasetUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        styles?: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
        } | null | undefined> | undefined;
    }[];
    dataTables: {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "DataTableUid" | undefined;
        };
        columns: ({
            type: "number";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultNumber?: number | undefined;
        } | {
            type: "text";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: string | undefined;
            maxChars?: number | undefined;
        } | {
            type: "boolean";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultBoolean?: boolean | undefined;
        } | {
            type: "icon";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultIcon?: string | undefined;
        } | {
            type: "translatableText";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: Record<string, string> | undefined;
        } | {
            type: "dataTableRef";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            labelColumnUid?: DataTableColumnUid | undefined;
            valueColumnUid?: DataTableColumnUid | undefined;
            iconColumnUid?: DataTableColumnUid | undefined;
            defaultRowUids?: DataTableRowUid[] | undefined;
        } | {
            type: "dataTableLookup";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            sourceColumnUid?: DataTableColumnUid | undefined;
            columnUid?: DataTableColumnUid | undefined;
            chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
            multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
            multiSeparator?: string | undefined;
        } | {
            type: "choice";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            options?: {
                uid: string & {
                    readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
                };
                label: Record<string, string>;
                value?: number | undefined;
                icon?: string | undefined;
            }[] | undefined;
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            hasNumericValue?: boolean | undefined;
            hasIcon?: boolean | undefined;
        })[];
        rows: {
            uid: string & {
                readonly __bypp_flavor?: "DataTableRowUid" | undefined;
            };
            data?: Record<DataTableColumnUid, string | number | boolean | string[] | Record<string, string> | null> | undefined;
        }[];
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        sourceUid?: DataTableUid | undefined;
    }[];
    randomTables: {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        rows: {
            uid: string & {
                readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
            };
            content: string;
            range: number;
            randomTableRefs?: Record<string, RandomTableUid> | undefined;
        }[];
        title: string;
        diceFormula?: string | undefined;
    }[];
    tags: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagUid" | undefined;
        };
        useAsFolder: boolean;
        icon?: string | undefined;
        categoryUid?: TagCategoryUid | undefined;
    }[];
    tagCategories: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagCategoryUid" | undefined;
        };
        icon?: string | undefined;
    }[];
    scenes: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneUid" | undefined;
        };
        mapUid?: SceneMapUid | undefined;
        backgroundUid?: SceneBackgroundUid | undefined;
        lightPositionX?: number | undefined;
        lightPositionY?: number | undefined;
        lightPositionZ?: number | undefined;
        lightIntensity?: number | undefined;
        lightColor?: string | undefined;
        useCustomLightPosition?: boolean | undefined;
        indoorLight?: boolean | undefined;
    }[];
    sceneMaps: ({
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    } | {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    })[];
    sceneBackgrounds: ({
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    })[];
    assets: ({
        type: "image";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "video";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "audio";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        audioUrl?: string | undefined;
        audioDurationSeconds?: number | undefined;
        audioExt?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "audio-external";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        provider: string;
        externalId: string;
        thumbnailUrl?: string | undefined;
        durationSeconds?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "entity";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    })[];
    credits: {
        name: string;
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        role?: string | undefined;
    }[];
    artists: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }[];
    requires: {
        uid: string;
        category: string;
        name?: string | undefined;
        from?: {
            byppUrl: string;
            bundleVersion?: string | undefined;
            bundleName?: string | undefined;
        } | undefined;
    }[];
    entitySubtypes: {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "EntitySubtypeUid" | undefined;
        };
        baseType: "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story";
        icon?: string | undefined;
        help?: Record<string, string> | undefined;
    }[];
    entitySpawns: {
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
        activeModes?: EntityModeUid[] | undefined;
        choices?: Record<string, (VariableChoiceUid | DataTableRowUid)[]> | undefined;
    }[];
    image?: {
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | undefined;
    parentAttribution?: {
        authorName: string;
        license: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR";
        bundleName: string;
        sourceUrl?: string | undefined;
    } | undefined;
    creatorLinks?: string[] | undefined;
    theme?: {
        elements: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }>;
        tagStyles: {
            style: {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            };
            tagUid: string & {
                readonly __bypp_flavor?: "TagUid" | undefined;
            };
        }[];
        slug?: string | undefined;
    } | undefined;
}, {
    name: string;
    license: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR";
    version: 38;
    format: "bypp";
    exportedAt: string;
    bundleVersion: string;
    licenseVersion: "4.0";
    attribution: {
        authorName: string;
        authorUrl?: string | undefined;
        sourceUrl?: string | undefined;
    };
    image?: {
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | undefined;
    parentAttribution?: {
        authorName: string;
        license: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR";
        bundleName: string;
        sourceUrl?: string | undefined;
    } | undefined;
    creatorLinks?: string[] | undefined;
    dialects?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DialectUid" | undefined;
        };
        fontFamily?: string | undefined;
        order?: number | undefined;
        spokenByEntitiesUids?: EntityUid[] | undefined;
    }[] | undefined;
    entities?: ({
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    } | {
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
        }[] | undefined;
    })[] | undefined;
    pages?: ({
        type: "standard";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        chunksOrder: ChunkUid[];
    } | {
        type: "entity";
        uid: string & {
            readonly __bypp_flavor?: "PageUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
    })[] | undefined;
    chunks?: ({
        type: "gallery";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        assetUids?: AssetUid[] | undefined;
    } | {
        type: "random";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        randomTableUid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        folded?: boolean | undefined;
    } | {
        type: "text";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
        mentionedEntitiesUids?: EntityUid[] | undefined;
        wrappedInEntityUid?: EntityUid | undefined;
    } | {
        type: "markdown";
        uid: string & {
            readonly __bypp_flavor?: "ChunkUid" | undefined;
        };
        content: string;
        name?: string | undefined;
        blockStyle?: "gm-tips" | "more-info" | "warning" | "quote" | "note" | "tip" | "info" | "rule" | undefined;
        headingLevel?: 2 | 1 | 3 | 4 | undefined;
        headingMode?: "inside" | "outside" | undefined;
    })[] | undefined;
    datasets?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetUid" | undefined;
        };
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        targets?: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[] | undefined;
        targetTagsGroup?: "every" | "some" | undefined;
        sheetUid?: SheetUid | undefined;
        targetsSubtypes?: EntitySubtypeUid[] | undefined;
        laneWidgetUids?: WidgetUid[] | undefined;
        onlyIf?: {
            values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
            variableUid: string & {
                readonly __bypp_flavor?: "VariableUid" | undefined;
            };
        }[] | undefined;
        categories?: {
            name: string;
            uid: string & {
                readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
            };
            icon: string;
        }[] | undefined;
    }[] | undefined;
    variables?: ({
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
        gameDisplay?: {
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
        } | undefined;
        refresh?: string | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    } | {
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
    } | {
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
    } | {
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
    } | {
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
        gameDisplay?: {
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
        } | undefined;
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    } | {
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
        categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    })[] | undefined;
    widgets?: ({
        type: "pips";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        max?: number | undefined;
        icon?: string | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        layout?: "path" | "wrap" | undefined;
        curve?: number | undefined;
        startAngle?: number | undefined;
        closed?: boolean | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "actionRoll";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "entityGrid";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        gapX?: number | undefined;
        gapY?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        imageWidth?: number | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "empty";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "bigNumber";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "plainText";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "toggle";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        toggleIconType?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "bulletList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listStyleBulletBreakline?: boolean | undefined;
        listStyleBulletType?: string | undefined;
        listStyleBulletGap?: number | undefined;
        listStyleBulletIconGap?: number | undefined;
        listOptionStyle?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "inlineList";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        listVisibility?: string | undefined;
        listOptionStyle?: string | undefined;
        listStyleTextSeparator?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "bar";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        min?: number | undefined;
        max?: number | undefined;
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        maxVariable?: VariableUid | null | undefined;
        unit?: string | undefined;
        orientation?: "ltr" | "rtl" | "ttb" | "btt" | undefined;
        barColor?: string | undefined;
        bgColor?: string | undefined;
        showValue?: boolean | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "entityImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
        formatSlug?: "square" | "original" | "thumbnail" | "closeup" | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    } | {
        type: "wheel";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "WidgetUid" | undefined;
        };
        area?: {
            width: number;
            height: number;
        } | null | undefined;
        position?: {
            left: number;
            top: number;
        } | null | undefined;
        style?: {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        } | null | undefined;
        variableUid?: VariableUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        readingPosition?: string | undefined;
        labelOrientation?: string | undefined;
        radius?: number | undefined;
        actionsVariablesUids?: VariableUid[] | undefined;
        lane?: {
            weight: number;
            index: number;
            audience?: string | undefined;
            grow?: number | undefined;
        } | undefined;
    })[] | undefined;
    sheets?: {
        uid: string & {
            readonly __bypp_flavor?: "SheetUid" | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        name?: string | undefined;
        height?: number | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        widgetUids?: WidgetUid[] | undefined;
        compatibleDatasetUid?: DatasetUid | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        styles?: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
        } | null | undefined> | undefined;
    }[] | undefined;
    dataTables?: {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "DataTableUid" | undefined;
        };
        icon?: string | undefined;
        weight?: number | undefined;
        adminOnly?: boolean | undefined;
        sourceUid?: DataTableUid | undefined;
        columns?: ({
            type: "number";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultNumber?: number | undefined;
        } | {
            type: "text";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: string | undefined;
            maxChars?: number | undefined;
        } | {
            type: "boolean";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultBoolean?: boolean | undefined;
        } | {
            type: "icon";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultIcon?: string | undefined;
        } | {
            type: "translatableText";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            defaultValue?: Record<string, string> | undefined;
        } | {
            type: "dataTableRef";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            labelColumnUid?: DataTableColumnUid | undefined;
            valueColumnUid?: DataTableColumnUid | undefined;
            iconColumnUid?: DataTableColumnUid | undefined;
            defaultRowUids?: DataTableRowUid[] | undefined;
        } | {
            type: "dataTableLookup";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            dataTableUid?: DataTableUid | undefined;
            sourceColumnUid?: DataTableColumnUid | undefined;
            columnUid?: DataTableColumnUid | undefined;
            chainedLabelColumnUids?: DataTableColumnUid[] | undefined;
            multiAggregator?: "concat" | "min" | "max" | "sum" | "avg" | undefined;
            multiSeparator?: string | undefined;
        } | {
            type: "choice";
            uid: string & {
                readonly __bypp_flavor?: "DataTableColumnUid" | undefined;
            };
            options?: {
                uid: string & {
                    readonly __bypp_flavor?: "VariableChoiceUid" | undefined;
                };
                label: Record<string, string>;
                value?: number | undefined;
                icon?: string | undefined;
            }[] | undefined;
            label?: Record<string, string> | undefined;
            icon?: string | undefined;
            isMandatory?: boolean | undefined;
            isMultiple?: boolean | undefined;
            hasNumericValue?: boolean | undefined;
            hasIcon?: boolean | undefined;
        })[] | undefined;
        rows?: {
            uid: string & {
                readonly __bypp_flavor?: "DataTableRowUid" | undefined;
            };
            data?: Record<DataTableColumnUid, string | number | boolean | string[] | Record<string, string> | null> | undefined;
        }[] | undefined;
    }[] | undefined;
    randomTables?: {
        uid: string & {
            readonly __bypp_flavor?: "RandomTableUid" | undefined;
        };
        title: string;
        diceFormula?: string | undefined;
        rows?: {
            uid: string & {
                readonly __bypp_flavor?: "RandomTableRowUid" | undefined;
            };
            content: string;
            range?: number | undefined;
            randomTableRefs?: Record<string, RandomTableUid> | undefined;
        }[] | undefined;
    }[] | undefined;
    tags?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagUid" | undefined;
        };
        icon?: string | undefined;
        categoryUid?: TagCategoryUid | undefined;
        useAsFolder?: boolean | undefined;
    }[] | undefined;
    tagCategories?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "TagCategoryUid" | undefined;
        };
        icon?: string | undefined;
    }[] | undefined;
    scenes?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneUid" | undefined;
        };
        mapUid?: SceneMapUid | undefined;
        backgroundUid?: SceneBackgroundUid | undefined;
        lightPositionX?: number | undefined;
        lightPositionY?: number | undefined;
        lightPositionZ?: number | undefined;
        lightIntensity?: number | undefined;
        lightColor?: string | undefined;
        useCustomLightPosition?: boolean | undefined;
        indoorLight?: boolean | undefined;
    }[] | undefined;
    sceneMaps?: ({
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    } | {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneMapUid" | undefined;
        };
        grid: {
            type: "square" | "hexv" | "hexh";
            size: number;
            sizeInUnit: number;
            measureUnit: string;
            lineWidth: number;
            offset: {
                x: number;
                z: number;
            };
            color?: string | null | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
        sourceFormat?: string | undefined;
    })[] | undefined;
    sceneBackgrounds?: ({
        type: "customImage";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        dimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "customVideo";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "SceneBackgroundUid" | undefined;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        opacity?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    })[] | undefined;
    assets?: ({
        type: "image";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        originalUrl?: string | undefined;
        thumbnailUrl?: string | undefined;
        squareUrl?: string | undefined;
        closeupUrl?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "video";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        dimensions: {
            width: number;
            height: number;
        };
        videoUrl?: string | undefined;
        videoDimensions?: {
            width: number;
            height: number;
        } | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "audio";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        audioUrl?: string | undefined;
        audioDurationSeconds?: number | undefined;
        audioExt?: string | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "audio-external";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        provider: string;
        externalId: string;
        thumbnailUrl?: string | undefined;
        durationSeconds?: number | undefined;
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    } | {
        type: "entity";
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "AssetUid" | undefined;
        };
        entityUid: string & {
            readonly __bypp_flavor?: "EntityUid" | undefined;
        };
        artistCredit?: {
            artistUid: string & {
                readonly __bypp_flavor?: "ArtistUid" | undefined;
            };
            license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        } | undefined;
    })[] | undefined;
    credits?: {
        name: string;
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
        role?: string | undefined;
    }[] | undefined;
    artists?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "ArtistUid" | undefined;
        };
        url?: string | undefined;
        license?: "CC0" | "CC-BY" | "CC-BY-SA" | "CC-BY-NC" | "CC-BY-NC-SA" | "CC-BY-ND" | "CC-BY-NC-ND" | "ARR" | undefined;
    }[] | undefined;
    requires?: {
        uid: string;
        category: string;
        name?: string | undefined;
        from?: {
            byppUrl: string;
            bundleVersion?: string | undefined;
            bundleName?: string | undefined;
        } | undefined;
    }[] | undefined;
    theme?: {
        slug?: string | undefined;
        elements?: Record<string, {
            color?: string | undefined;
            justifyContent?: string | undefined;
            alignItems?: string | undefined;
            flexDirection?: string | undefined;
            lineHeight?: number | undefined;
            fontFamilyId?: string | undefined;
            fontScale?: number | undefined;
            paddingTop?: number | undefined;
            paddingRight?: number | undefined;
            paddingBottom?: number | undefined;
            paddingLeft?: number | undefined;
            borderWidth?: number | number[] | undefined;
            borderStyle?: string | undefined;
            borderColor?: string | undefined;
            borderRadius?: string | undefined;
            background?: {
                assetUid: string & {
                    readonly __bypp_flavor?: "AssetUid" | undefined;
                };
                objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
            } | undefined;
            rotation?: number | undefined;
            fontWeight?: string | undefined;
            fontStyle?: string | undefined;
            marginTop?: number | undefined;
            marginRight?: number | undefined;
            marginBottom?: number | undefined;
            marginLeft?: number | undefined;
            backgroundColor?: string | undefined;
            textDecoration?: string | undefined;
            backgroundRepeat?: boolean | undefined;
            margin?: number | number[] | undefined;
            padding?: number | number[] | undefined;
        }> | undefined;
        tagStyles?: {
            style: {
                color?: string | undefined;
                justifyContent?: string | undefined;
                alignItems?: string | undefined;
                flexDirection?: string | undefined;
                lineHeight?: number | undefined;
                fontFamilyId?: string | undefined;
                fontScale?: number | undefined;
                paddingTop?: number | undefined;
                paddingRight?: number | undefined;
                paddingBottom?: number | undefined;
                paddingLeft?: number | undefined;
                borderWidth?: number | number[] | undefined;
                borderStyle?: string | undefined;
                borderColor?: string | undefined;
                borderRadius?: string | undefined;
                background?: {
                    assetUid: string & {
                        readonly __bypp_flavor?: "AssetUid" | undefined;
                    };
                    objectFit?: "fill" | "none" | "cover" | "contain" | "scale-down" | undefined;
                } | undefined;
                rotation?: number | undefined;
                fontWeight?: string | undefined;
                fontStyle?: string | undefined;
                marginTop?: number | undefined;
                marginRight?: number | undefined;
                marginBottom?: number | undefined;
                marginLeft?: number | undefined;
                backgroundColor?: string | undefined;
                textDecoration?: string | undefined;
                backgroundRepeat?: boolean | undefined;
                margin?: number | number[] | undefined;
                padding?: number | number[] | undefined;
            };
            tagUid: string & {
                readonly __bypp_flavor?: "TagUid" | undefined;
            };
        }[] | undefined;
    } | undefined;
    entitySubtypes?: {
        name: Record<string, string>;
        uid: string & {
            readonly __bypp_flavor?: "EntitySubtypeUid" | undefined;
        };
        baseType: "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story";
        icon?: string | undefined;
        help?: Record<string, string> | undefined;
    }[] | undefined;
    entitySpawns?: {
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
        activeModes?: EntityModeUid[] | undefined;
        choices?: Record<string, (VariableChoiceUid | DataTableRowUid)[]> | undefined;
    }[] | undefined;
}>;
type BeyondPaperV38 = z.infer<typeof BeyondPaperV38Schema>;

declare const DatasetCategoryV7Schema: z.ZodObject<{
    uid: z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>;
    name: z.ZodString;
    icon: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
    };
    icon: string;
}, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
    };
    icon: string;
}>;
type DatasetCategoryV7 = z.infer<typeof DatasetCategoryV7Schema>;
declare const DatasetV7Schema: z.ZodObject<{
    uid: z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>;
} & {
    name: z.ZodString;
} & {
    weight: z.ZodOptional<z.ZodNumber>;
    targets: z.ZodDefault<z.ZodArray<z.ZodUnion<[z.ZodEnum<["character", "creature", "place", "group", "item", "ability", "event", "story", "note"]>, z.ZodType<TagUid, z.ZodTypeDef, TagUid>]>, "many">>;
    targetTagsGroup: z.ZodOptional<z.ZodEnum<["every", "some"]>>;
    sheetUid: z.ZodOptional<z.ZodType<SheetUid, z.ZodTypeDef, SheetUid>>;
} & {
    targetsSubtypes: z.ZodDefault<z.ZodArray<z.ZodType<EntitySubtypeUid, z.ZodTypeDef, EntitySubtypeUid>, "many">>;
} & {
    icon: z.ZodOptional<z.ZodString>;
} & {
    adminOnly: z.ZodOptional<z.ZodBoolean>;
} & {
    laneWidgetUids: z.ZodOptional<z.ZodArray<z.ZodType<WidgetUid, z.ZodTypeDef, WidgetUid>, "many">>;
} & {
    onlyIf: z.ZodOptional<z.ZodArray<z.ZodObject<{
        variableUid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
        values: z.ZodArray<z.ZodUnion<[z.ZodType<VariableChoiceUid, z.ZodTypeDef, VariableChoiceUid>, z.ZodType<DataTableRowUid, z.ZodTypeDef, DataTableRowUid>, z.ZodType<EntityUid, z.ZodTypeDef, EntityUid>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }, {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }>, "many">>;
} & {
    categories: z.ZodOptional<z.ZodArray<z.ZodObject<{
        uid: z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>;
        name: z.ZodString;
        icon: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }, {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetUid" | undefined;
    };
    targets: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[];
    targetsSubtypes: EntitySubtypeUid[];
    icon?: string | undefined;
    weight?: number | undefined;
    adminOnly?: boolean | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sheetUid?: SheetUid | undefined;
    laneWidgetUids?: WidgetUid[] | undefined;
    onlyIf?: {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    categories?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }[] | undefined;
}, {
    name: string;
    uid: string & {
        readonly __bypp_flavor?: "DatasetUid" | undefined;
    };
    icon?: string | undefined;
    weight?: number | undefined;
    adminOnly?: boolean | undefined;
    targets?: (TagUid | "note" | "character" | "creature" | "place" | "group" | "item" | "ability" | "event" | "story")[] | undefined;
    targetTagsGroup?: "every" | "some" | undefined;
    sheetUid?: SheetUid | undefined;
    targetsSubtypes?: EntitySubtypeUid[] | undefined;
    laneWidgetUids?: WidgetUid[] | undefined;
    onlyIf?: {
        values: (EntityUid | VariableChoiceUid | DataTableRowUid)[];
        variableUid: string & {
            readonly __bypp_flavor?: "VariableUid" | undefined;
        };
    }[] | undefined;
    categories?: {
        name: string;
        uid: string & {
            readonly __bypp_flavor?: "DatasetCategoryUid" | undefined;
        };
        icon: string;
    }[] | undefined;
}>;
type DatasetV7 = z.infer<typeof DatasetV7Schema>;

/** Where each of its datasets ranks the variable. */
declare const CategoryByDatasetV16Schema: z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>;
type CategoryByDatasetV16 = z.infer<typeof CategoryByDatasetV16Schema>;
declare const NumberVariableV16Schema: z.ZodObject<Omit<{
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
    gameDisplay?: {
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
    } | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    gameDisplay?: {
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
    } | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>;
declare const TextVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const BooleanVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const ChoiceVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const FormulaVariableV16Schema: z.ZodObject<Omit<{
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
    gameDisplay?: {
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
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    gameDisplay?: {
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
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>;
declare const RollVariableV16Schema: z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"roll">;
    diceFormula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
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
    icon: z.ZodOptional<z.ZodString>;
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
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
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
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>;
declare const DataTableRefVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const DataTableLookupVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const ImageVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const DataTableDirectLookupVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const EntityRefVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const EntityLookupVariableV16Schema: z.ZodObject<Omit<{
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
}>;
declare const EntitySpawnRefVariableV16Schema: z.ZodObject<Omit<{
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
}>;
type NumberVariableV16 = z.infer<typeof NumberVariableV16Schema>;
type TextVariableV16 = z.infer<typeof TextVariableV16Schema>;
type BooleanVariableV16 = z.infer<typeof BooleanVariableV16Schema>;
type ChoiceVariableV16 = z.infer<typeof ChoiceVariableV16Schema>;
type FormulaVariableV16 = z.infer<typeof FormulaVariableV16Schema>;
type RollVariableV16 = z.infer<typeof RollVariableV16Schema>;
type DataTableRefVariableV16 = z.infer<typeof DataTableRefVariableV16Schema>;
type DataTableLookupVariableV16 = z.infer<typeof DataTableLookupVariableV16Schema>;
type ImageVariableV16 = z.infer<typeof ImageVariableV16Schema>;
type DataTableDirectLookupVariableV16 = z.infer<typeof DataTableDirectLookupVariableV16Schema>;
type EntityRefVariableV16 = z.infer<typeof EntityRefVariableV16Schema>;
type EntityLookupVariableV16 = z.infer<typeof EntityLookupVariableV16Schema>;
type EntitySpawnRefVariableV16 = z.infer<typeof EntitySpawnRefVariableV16Schema>;
/**
 * Discriminated union of all variable variants as of bypp v38. Narrow with
 * `variable.type`.
 */
declare const VariableV16Schema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<Omit<{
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
    gameDisplay?: {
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
    } | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    gameDisplay?: {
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
    } | undefined;
    refresh?: string | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
}>, z.ZodObject<Omit<{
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
    gameDisplay?: {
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
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    gameDisplay?: {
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
    } | undefined;
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
}>, z.ZodObject<Omit<{
    uid: z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>;
    name: z.ZodString;
    datasetsUids: z.ZodArray<z.ZodType<DatasetUid, z.ZodTypeDef, DatasetUid>, "many">;
    isMandatory: z.ZodOptional<z.ZodBoolean>;
    isHiddenFromSheet: z.ZodOptional<z.ZodBoolean>;
    type: z.ZodLiteral<"roll">;
    diceFormula: z.ZodOptional<z.ZodString>;
    depsVariablesUid: z.ZodOptional<z.ZodArray<z.ZodType<VariableUid, z.ZodTypeDef, VariableUid>, "many">>;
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
    icon: z.ZodOptional<z.ZodString>;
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
    label: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "icon"> & {
    categoryByDataset: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<DatasetCategoryUid, z.ZodTypeDef, DatasetCategoryUid>>>;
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
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
    categoryByDataset?: Record<string, DatasetCategoryUid> | undefined;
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
}>]>;
type VariableV16 = z.infer<typeof VariableV16Schema>;

export { type BeyondPaperV38 as B, type CategoryByDatasetV16 as C, type DataTableLookupVariableV16 as D, type EntitySpawnRefVariableV16 as E, type FormulaVariableV16 as F, type ImageVariableV16 as I, type NumberVariableV16 as N, type RollVariableV16 as R, type TextVariableV16 as T, type VariableV16 as V, BeyondPaperV38Schema as a, type BooleanVariableV16 as b, BooleanVariableV16Schema as c, type DataTableRefVariableV16 as d, type DatasetV7 as e, type DatasetCategoryV7 as f, CategoryByDatasetV16Schema as g, type ChoiceVariableV16 as h, ChoiceVariableV16Schema as i, type DataTableDirectLookupVariableV16 as j, DataTableDirectLookupVariableV16Schema as k, DataTableLookupVariableV16Schema as l, DataTableRefVariableV16Schema as m, DatasetCategoryV7Schema as n, DatasetV7Schema as o, type EntityLookupVariableV16 as p, EntityLookupVariableV16Schema as q, type EntityRefVariableV16 as r, EntityRefVariableV16Schema as s, EntitySpawnRefVariableV16Schema as t, FormulaVariableV16Schema as u, ImageVariableV16Schema as v, NumberVariableV16Schema as w, RollVariableV16Schema as x, TextVariableV16Schema as y, VariableV16Schema as z };
