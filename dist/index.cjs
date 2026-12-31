"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AbilityEntitySchema: () => AbilityEntityV19Schema,
  AbilityEntityV10Schema: () => AbilityEntityV10Schema,
  AbilityEntityV11Schema: () => AbilityEntityV11Schema,
  AbilityEntityV13Schema: () => AbilityEntityV13Schema,
  AbilityEntityV15Schema: () => AbilityEntityV15Schema,
  AbilityEntityV16Schema: () => AbilityEntityV16Schema,
  AbilityEntityV17Schema: () => AbilityEntityV17Schema,
  AbilityEntityV18Schema: () => AbilityEntityV18Schema,
  AbilityEntityV19Schema: () => AbilityEntityV19Schema,
  AbilityEntityV1Schema: () => AbilityEntityV1Schema,
  AbilityEntityV2Schema: () => AbilityEntityV2Schema,
  AbilityEntityV3Schema: () => AbilityEntityV3Schema,
  AbilityEntityV4Schema: () => AbilityEntityV4Schema,
  AbilityEntityV5Schema: () => AbilityEntityV5Schema,
  AbilityEntityV6Schema: () => AbilityEntityV6Schema,
  AbilityEntityV7Schema: () => AbilityEntityV7Schema,
  AbilityEntityV8Schema: () => AbilityEntityV8Schema,
  AbilityEntityV9Schema: () => AbilityEntityV9Schema,
  ActionEntityListLineSchema: () => ActionEntityListLineV51Schema,
  ActionEntityListLineV42Schema: () => ActionEntityListLineV42Schema,
  ActionEntityListLineV51Schema: () => ActionEntityListLineV51Schema,
  ActionListLineSchema: () => ActionListLineV42Schema,
  ActionListLineV42Schema: () => ActionListLineV42Schema,
  ActionOutcomeKindSchema: () => ActionOutcomeKindV45Schema,
  ActionOutcomeKindV45Schema: () => ActionOutcomeKindV45Schema,
  ActionOutcomeSchema: () => ActionOutcomeV51Schema,
  ActionOutcomeV45Schema: () => ActionOutcomeV45Schema,
  ActionOutcomeV48Schema: () => ActionOutcomeV48Schema,
  ActionOutcomeV51Schema: () => ActionOutcomeV51Schema,
  ActionPromptOptionKeyV44Schema: () => ActionPromptOptionKeyV44Schema,
  ActionPromptOptionSchema: () => ActionPromptOptionV44Schema,
  ActionPromptOptionV44Schema: () => ActionPromptOptionV44Schema,
  ActionPromptSchema: () => ActionPromptV44Schema,
  ActionPromptV44Schema: () => ActionPromptV44Schema,
  ActionRequirementComparatorSchema: () => ActionRequirementComparatorV45Schema,
  ActionRequirementComparatorV45Schema: () => ActionRequirementComparatorV45Schema,
  ActionRequirementSchema: () => ActionRequirementV45Schema,
  ActionRequirementV45Schema: () => ActionRequirementV45Schema,
  ActionRollSchema: () => ActionRollV26Schema,
  ActionRollV26Schema: () => ActionRollV26Schema,
  ActionSectionsSchema: () => ActionSectionsV51Schema,
  ActionSectionsV26Schema: () => ActionSectionsV26Schema,
  ActionSectionsV42Schema: () => ActionSectionsV42Schema,
  ActionSectionsV44Schema: () => ActionSectionsV44Schema,
  ActionSectionsV45Schema: () => ActionSectionsV45Schema,
  ActionSectionsV48Schema: () => ActionSectionsV48Schema,
  ActionSectionsV51Schema: () => ActionSectionsV51Schema,
  ActionTableSchema: () => ActionTableV48Schema,
  ActionTableV48Schema: () => ActionTableV48Schema,
  ActionVisualIconCompoSlotConfigSchema: () => IconCompoSlotConfigV1Schema,
  ActionVisualSchema: () => ActionVisualV1Schema,
  ActionVisualV1Schema: () => ActionVisualV1Schema,
  ActionZoneSchema: () => ActionZoneV51Schema,
  ActionZoneV45Schema: () => ActionZoneV45Schema,
  ActionZoneV48Schema: () => ActionZoneV48Schema,
  ActionZoneV51Schema: () => ActionZoneV51Schema,
  ArtistCreditSchema: () => ArtistCreditV1Schema,
  ArtistCreditV1Schema: () => ArtistCreditV1Schema,
  ArtistSchema: () => ArtistV33Schema,
  ArtistV33Schema: () => ArtistV33Schema,
  AspectEntitySchema: () => AspectEntityV19Schema,
  AspectEntityV14Schema: () => AspectEntityV14Schema,
  AspectEntityV15Schema: () => AspectEntityV15Schema,
  AspectEntityV16Schema: () => AspectEntityV16Schema,
  AspectEntityV17Schema: () => AspectEntityV17Schema,
  AspectEntityV18Schema: () => AspectEntityV18Schema,
  AspectEntityV19Schema: () => AspectEntityV19Schema,
  AssetBaseSchema: () => AssetBaseV4Schema,
  AssetBaseV1Schema: () => AssetBaseV1Schema,
  AssetBaseV2Schema: () => AssetBaseV2Schema,
  AssetBaseV3Schema: () => AssetBaseV3Schema,
  AssetBaseV4Schema: () => AssetBaseV4Schema,
  AssetSchema: () => AssetV4Schema,
  AssetUidSchema: () => AssetUidSchema,
  AssetV1Schema: () => AssetV1Schema,
  AssetV2Schema: () => AssetV2Schema,
  AssetV3Schema: () => AssetV3Schema,
  AssetV4Schema: () => AssetV4Schema,
  AttributesSetLaneSchema: () => AttributesSetLaneV40Schema,
  AttributesSetLaneV40Schema: () => AttributesSetLaneV40Schema,
  AttributesSetSchema: () => AttributesSetV40Schema,
  AttributesSetV40Schema: () => AttributesSetV40Schema,
  AttributionSchema: () => AttributionV3Schema,
  AttributionV3Schema: () => AttributionV3Schema,
  AudioAssetSchema: () => AudioAssetV4Schema,
  AudioAssetV1Schema: () => AudioAssetV1Schema,
  AudioAssetV2Schema: () => AudioAssetV2Schema,
  AudioAssetV3Schema: () => AudioAssetV3Schema,
  AudioAssetV4Schema: () => AudioAssetV4Schema,
  AudioExternalAssetSchema: () => AudioExternalAssetV4Schema,
  AudioExternalAssetV1Schema: () => AudioExternalAssetV1Schema,
  AudioExternalAssetV2Schema: () => AudioExternalAssetV2Schema,
  AudioExternalAssetV3Schema: () => AudioExternalAssetV3Schema,
  AudioExternalAssetV4Schema: () => AudioExternalAssetV4Schema,
  BYPP_FORMAT_EXT: () => BYPP_FORMAT_EXT,
  BYPP_FORMAT_VERSION: () => BYPP_FORMAT_VERSION,
  BarOrientationSchema: () => BarOrientationV1Schema,
  BarOrientationV1Schema: () => BarOrientationV1Schema,
  BeyondPaperSchema: () => BeyondPaperV51Schema,
  BeyondPaperV10Schema: () => BeyondPaperV10Schema,
  BeyondPaperV11Schema: () => BeyondPaperV11Schema,
  BeyondPaperV12Schema: () => BeyondPaperV12Schema,
  BeyondPaperV13Schema: () => BeyondPaperV13Schema,
  BeyondPaperV14Schema: () => BeyondPaperV14Schema,
  BeyondPaperV15Schema: () => BeyondPaperV15Schema,
  BeyondPaperV16Schema: () => BeyondPaperV16Schema,
  BeyondPaperV17Schema: () => BeyondPaperV17Schema,
  BeyondPaperV18Schema: () => BeyondPaperV18Schema,
  BeyondPaperV19Schema: () => BeyondPaperV19Schema,
  BeyondPaperV1Schema: () => BeyondPaperV1Schema,
  BeyondPaperV20Schema: () => BeyondPaperV20Schema,
  BeyondPaperV21Schema: () => BeyondPaperV21Schema,
  BeyondPaperV22Schema: () => BeyondPaperV22Schema,
  BeyondPaperV23Schema: () => BeyondPaperV23Schema,
  BeyondPaperV24Schema: () => BeyondPaperV24Schema,
  BeyondPaperV25Schema: () => BeyondPaperV25Schema,
  BeyondPaperV26Schema: () => BeyondPaperV26Schema,
  BeyondPaperV27Schema: () => BeyondPaperV27Schema,
  BeyondPaperV28Schema: () => BeyondPaperV28Schema,
  BeyondPaperV29Schema: () => BeyondPaperV29Schema,
  BeyondPaperV2Schema: () => BeyondPaperV2Schema,
  BeyondPaperV30Schema: () => BeyondPaperV30Schema,
  BeyondPaperV31Schema: () => BeyondPaperV31Schema,
  BeyondPaperV32Schema: () => BeyondPaperV32Schema,
  BeyondPaperV33Schema: () => BeyondPaperV33Schema,
  BeyondPaperV34Schema: () => BeyondPaperV34Schema,
  BeyondPaperV35Schema: () => BeyondPaperV35Schema,
  BeyondPaperV36Schema: () => BeyondPaperV36Schema,
  BeyondPaperV37Schema: () => BeyondPaperV37Schema,
  BeyondPaperV38Schema: () => BeyondPaperV38Schema,
  BeyondPaperV39Schema: () => BeyondPaperV39Schema,
  BeyondPaperV3Schema: () => BeyondPaperV3Schema,
  BeyondPaperV40Schema: () => BeyondPaperV40Schema,
  BeyondPaperV41Schema: () => BeyondPaperV41Schema,
  BeyondPaperV42Schema: () => BeyondPaperV42Schema,
  BeyondPaperV43Schema: () => BeyondPaperV43Schema,
  BeyondPaperV44Schema: () => BeyondPaperV44Schema,
  BeyondPaperV45Schema: () => BeyondPaperV45Schema,
  BeyondPaperV46Schema: () => BeyondPaperV46Schema,
  BeyondPaperV47Schema: () => BeyondPaperV47Schema,
  BeyondPaperV48Schema: () => BeyondPaperV48Schema,
  BeyondPaperV49Schema: () => BeyondPaperV49Schema,
  BeyondPaperV4Schema: () => BeyondPaperV4Schema,
  BeyondPaperV50Schema: () => BeyondPaperV50Schema,
  BeyondPaperV51Schema: () => BeyondPaperV51Schema,
  BeyondPaperV5Schema: () => BeyondPaperV5Schema,
  BeyondPaperV6Schema: () => BeyondPaperV6Schema,
  BeyondPaperV7Schema: () => BeyondPaperV7Schema,
  BeyondPaperV8Schema: () => BeyondPaperV8Schema,
  BeyondPaperV9Schema: () => BeyondPaperV9Schema,
  BooleanVariableSchema: () => BooleanVariableV22Schema,
  BooleanVariableV11Schema: () => BooleanVariableV11Schema,
  BooleanVariableV16Schema: () => BooleanVariableV16Schema,
  BooleanVariableV1Schema: () => BooleanVariableV1Schema,
  BooleanVariableV22Schema: () => BooleanVariableV22Schema,
  BooleanVariableV8Schema: () => BooleanVariableV8Schema,
  BundleCreditSchema: () => BundleCreditV29Schema,
  BundleCreditV29Schema: () => BundleCreditV29Schema,
  BundleImageSchema: () => BundleImageV15Schema,
  BundleImageV14Schema: () => BundleImageV14Schema,
  BundleImageV15Schema: () => BundleImageV15Schema,
  ByppFileUrlSchema: () => ByppFileUrlV1Schema,
  ByppFileUrlV1Schema: () => ByppFileUrlV1Schema,
  CategoryByDatasetSchema: () => CategoryByDatasetV16Schema,
  CategoryByDatasetV16Schema: () => CategoryByDatasetV16Schema,
  CcLicenseSchema: () => CcLicenseV3Schema,
  CcLicenseV3Schema: () => CcLicenseV3Schema,
  CharacterEntitySchema: () => CharacterEntityV19Schema,
  CharacterEntityV10Schema: () => CharacterEntityV10Schema,
  CharacterEntityV11Schema: () => CharacterEntityV11Schema,
  CharacterEntityV12Schema: () => CharacterEntityV12Schema,
  CharacterEntityV13Schema: () => CharacterEntityV13Schema,
  CharacterEntityV15Schema: () => CharacterEntityV15Schema,
  CharacterEntityV16Schema: () => CharacterEntityV16Schema,
  CharacterEntityV17Schema: () => CharacterEntityV17Schema,
  CharacterEntityV18Schema: () => CharacterEntityV18Schema,
  CharacterEntityV19Schema: () => CharacterEntityV19Schema,
  CharacterEntityV1Schema: () => CharacterEntityV1Schema,
  CharacterEntityV2Schema: () => CharacterEntityV2Schema,
  CharacterEntityV3Schema: () => CharacterEntityV3Schema,
  CharacterEntityV4Schema: () => CharacterEntityV4Schema,
  CharacterEntityV5Schema: () => CharacterEntityV5Schema,
  CharacterEntityV6Schema: () => CharacterEntityV6Schema,
  CharacterEntityV7Schema: () => CharacterEntityV7Schema,
  CharacterEntityV8Schema: () => CharacterEntityV8Schema,
  CharacterEntityV9Schema: () => CharacterEntityV9Schema,
  ChoiceOptionSchema: () => ChoiceOptionV27Schema,
  ChoiceOptionV1Schema: () => ChoiceOptionV1Schema,
  ChoiceOptionV27Schema: () => ChoiceOptionV27Schema,
  ChoiceVariableSchema: () => ChoiceVariableV22Schema,
  ChoiceVariableV11Schema: () => ChoiceVariableV11Schema,
  ChoiceVariableV16Schema: () => ChoiceVariableV16Schema,
  ChoiceVariableV1Schema: () => ChoiceVariableV1Schema,
  ChoiceVariableV22Schema: () => ChoiceVariableV22Schema,
  ChoiceVariableV8Schema: () => ChoiceVariableV8Schema,
  ChunkBaseSchema: () => ChunkBaseV2Schema,
  ChunkBaseV1Schema: () => ChunkBaseV1Schema,
  ChunkBaseV2Schema: () => ChunkBaseV2Schema,
  ChunkBlockStyleSchema: () => ChunkBlockStyleV1Schema,
  ChunkBlockStyleV1Schema: () => ChunkBlockStyleV1Schema,
  ChunkDataTableSchema: () => ChunkDataTableV49Schema,
  ChunkDataTableV46Schema: () => ChunkDataTableV46Schema,
  ChunkDataTableV49Schema: () => ChunkDataTableV49Schema,
  ChunkGallerySchema: () => ChunkGalleryV2Schema,
  ChunkGalleryV1Schema: () => ChunkGalleryV1Schema,
  ChunkGalleryV2Schema: () => ChunkGalleryV2Schema,
  ChunkHeadingLevelSchema: () => ChunkHeadingLevelV1Schema,
  ChunkHeadingLevelV1Schema: () => ChunkHeadingLevelV1Schema,
  ChunkHeadingModeSchema: () => ChunkHeadingModeV1Schema,
  ChunkHeadingModeV1Schema: () => ChunkHeadingModeV1Schema,
  ChunkMarkdownSchema: () => ChunkMarkdownV12Schema,
  ChunkMarkdownV12Schema: () => ChunkMarkdownV12Schema,
  ChunkRandomSchema: () => ChunkRandomV2Schema,
  ChunkRandomV1Schema: () => ChunkRandomV1Schema,
  ChunkRandomV2Schema: () => ChunkRandomV2Schema,
  ChunkSchema: () => ChunkV49Schema,
  ChunkTextProxyV1Schema: () => ChunkTextProxyV1Schema,
  ChunkTextProxyV2Schema: () => ChunkTextProxyV2Schema,
  ChunkTextSchema: () => ChunkTextV11Schema,
  ChunkTextV11Schema: () => ChunkTextV11Schema,
  ChunkTextV1Schema: () => ChunkTextV1Schema,
  ChunkTextV2Schema: () => ChunkTextV2Schema,
  ChunkUidSchema: () => ChunkUidSchema,
  ChunkV11Schema: () => ChunkV11Schema,
  ChunkV12Schema: () => ChunkV12Schema,
  ChunkV1Schema: () => ChunkV1Schema,
  ChunkV2Schema: () => ChunkV2Schema,
  ChunkV46Schema: () => ChunkV46Schema,
  ChunkV49Schema: () => ChunkV49Schema,
  CreatureEntitySchema: () => CreatureEntityV19Schema,
  CreatureEntityV10Schema: () => CreatureEntityV10Schema,
  CreatureEntityV11Schema: () => CreatureEntityV11Schema,
  CreatureEntityV13Schema: () => CreatureEntityV13Schema,
  CreatureEntityV14Schema: () => CreatureEntityV14Schema,
  CreatureEntityV15Schema: () => CreatureEntityV15Schema,
  CreatureEntityV16Schema: () => CreatureEntityV16Schema,
  CreatureEntityV17Schema: () => CreatureEntityV17Schema,
  CreatureEntityV18Schema: () => CreatureEntityV18Schema,
  CreatureEntityV19Schema: () => CreatureEntityV19Schema,
  CreatureEntityV1Schema: () => CreatureEntityV1Schema,
  CreatureEntityV2Schema: () => CreatureEntityV2Schema,
  CreatureEntityV3Schema: () => CreatureEntityV3Schema,
  CreatureEntityV4Schema: () => CreatureEntityV4Schema,
  CreatureEntityV5Schema: () => CreatureEntityV5Schema,
  CreatureEntityV6Schema: () => CreatureEntityV6Schema,
  CreatureEntityV7Schema: () => CreatureEntityV7Schema,
  CreatureEntityV8Schema: () => CreatureEntityV8Schema,
  CreatureEntityV9Schema: () => CreatureEntityV9Schema,
  CreditSchema: () => CreditV1Schema,
  CreditV1Schema: () => CreditV1Schema,
  CurrencySchema: () => CurrencyV47Schema,
  CurrencyV47Schema: () => CurrencyV47Schema,
  CustomImageSceneBackgroundSchema: () => CustomImageSceneBackgroundV5Schema,
  CustomImageSceneBackgroundV1Schema: () => CustomImageSceneBackgroundV1Schema,
  CustomImageSceneBackgroundV2Schema: () => CustomImageSceneBackgroundV2Schema,
  CustomImageSceneBackgroundV3Schema: () => CustomImageSceneBackgroundV3Schema,
  CustomImageSceneBackgroundV4Schema: () => CustomImageSceneBackgroundV4Schema,
  CustomImageSceneBackgroundV5Schema: () => CustomImageSceneBackgroundV5Schema,
  CustomImageSceneMapSchema: () => CustomImageSceneMapV5Schema,
  CustomImageSceneMapV1Schema: () => CustomImageSceneMapV1Schema,
  CustomImageSceneMapV2Schema: () => CustomImageSceneMapV2Schema,
  CustomImageSceneMapV3Schema: () => CustomImageSceneMapV3Schema,
  CustomImageSceneMapV4Schema: () => CustomImageSceneMapV4Schema,
  CustomImageSceneMapV5Schema: () => CustomImageSceneMapV5Schema,
  CustomVideoSceneBackgroundSchema: () => CustomVideoSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV1Schema: () => CustomVideoSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV2Schema: () => CustomVideoSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV3Schema: () => CustomVideoSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV4Schema: () => CustomVideoSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV5Schema: () => CustomVideoSceneBackgroundV5Schema,
  CustomVideoSceneMapSchema: () => CustomVideoSceneMapV5Schema,
  CustomVideoSceneMapV1Schema: () => CustomVideoSceneMapV1Schema,
  CustomVideoSceneMapV2Schema: () => CustomVideoSceneMapV2Schema,
  CustomVideoSceneMapV3Schema: () => CustomVideoSceneMapV3Schema,
  CustomVideoSceneMapV4Schema: () => CustomVideoSceneMapV4Schema,
  CustomVideoSceneMapV5Schema: () => CustomVideoSceneMapV5Schema,
  DOWN_MIGRATIONS: () => DOWN_MIGRATIONS,
  DataTableCellValueSchema: () => DataTableCellValueV2Schema,
  DataTableCellValueV2Schema: () => DataTableCellValueV2Schema,
  DataTableColumnBooleanSchema: () => DataTableColumnBooleanV2Schema,
  DataTableColumnBooleanV2Schema: () => DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceSchema: () => DataTableColumnChoiceV4Schema,
  DataTableColumnChoiceV2Schema: () => DataTableColumnChoiceV2Schema,
  DataTableColumnChoiceV4Schema: () => DataTableColumnChoiceV4Schema,
  DataTableColumnDataTableLookupSchema: () => DataTableColumnDataTableLookupV2Schema,
  DataTableColumnDataTableLookupV2Schema: () => DataTableColumnDataTableLookupV2Schema,
  DataTableColumnDataTableRefSchema: () => DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableRefV2Schema: () => DataTableColumnDataTableRefV2Schema,
  DataTableColumnIconSchema: () => DataTableColumnIconV2Schema,
  DataTableColumnIconV2Schema: () => DataTableColumnIconV2Schema,
  DataTableColumnNumberSchema: () => DataTableColumnNumberV2Schema,
  DataTableColumnNumberV2Schema: () => DataTableColumnNumberV2Schema,
  DataTableColumnSchema: () => DataTableColumnV4Schema,
  DataTableColumnTextSchema: () => DataTableColumnTextV2Schema,
  DataTableColumnTextV2Schema: () => DataTableColumnTextV2Schema,
  DataTableColumnTranslatableTextSchema: () => DataTableColumnTranslatableTextV2Schema,
  DataTableColumnTranslatableTextV2Schema: () => DataTableColumnTranslatableTextV2Schema,
  DataTableColumnUidSchema: () => DataTableColumnUidSchema,
  DataTableColumnV2Schema: () => DataTableColumnV2Schema,
  DataTableColumnV4Schema: () => DataTableColumnV4Schema,
  DataTableComparatorSchema: () => DataTableComparatorV49Schema,
  DataTableComparatorV49Schema: () => DataTableComparatorV49Schema,
  DataTableConditionSchema: () => DataTableConditionV49Schema,
  DataTableConditionV46Schema: () => DataTableConditionV46Schema,
  DataTableConditionV49Schema: () => DataTableConditionV49Schema,
  DataTableDirectLookupVariableSchema: () => DataTableDirectLookupVariableV22Schema,
  DataTableDirectLookupVariableV11Schema: () => DataTableDirectLookupVariableV11Schema,
  DataTableDirectLookupVariableV16Schema: () => DataTableDirectLookupVariableV16Schema,
  DataTableDirectLookupVariableV22Schema: () => DataTableDirectLookupVariableV22Schema,
  DataTableDirectLookupVariableV6Schema: () => DataTableDirectLookupVariableV6Schema,
  DataTableDirectLookupVariableV8Schema: () => DataTableDirectLookupVariableV8Schema,
  DataTableLookupVariableSchema: () => DataTableLookupVariableV22Schema,
  DataTableLookupVariableV11Schema: () => DataTableLookupVariableV11Schema,
  DataTableLookupVariableV16Schema: () => DataTableLookupVariableV16Schema,
  DataTableLookupVariableV22Schema: () => DataTableLookupVariableV22Schema,
  DataTableLookupVariableV2Schema: () => DataTableLookupVariableV2Schema,
  DataTableLookupVariableV8Schema: () => DataTableLookupVariableV8Schema,
  DataTableNumberConditionSchema: () => DataTableNumberConditionV49Schema,
  DataTableNumberConditionV49Schema: () => DataTableNumberConditionV49Schema,
  DataTableRefVariableSchema: () => DataTableRefVariableV22Schema,
  DataTableRefVariableV11Schema: () => DataTableRefVariableV11Schema,
  DataTableRefVariableV16Schema: () => DataTableRefVariableV16Schema,
  DataTableRefVariableV22Schema: () => DataTableRefVariableV22Schema,
  DataTableRefVariableV2Schema: () => DataTableRefVariableV2Schema,
  DataTableRefVariableV8Schema: () => DataTableRefVariableV8Schema,
  DataTableRowSchema: () => DataTableRowV3Schema,
  DataTableRowUidSchema: () => DataTableRowUidSchema,
  DataTableRowV2Schema: () => DataTableRowV2Schema,
  DataTableRowV3Schema: () => DataTableRowV3Schema,
  DataTableSchema: () => DataTableV4Schema,
  DataTableUidSchema: () => DataTableUidSchema,
  DataTableV2Schema: () => DataTableV2Schema,
  DataTableV3Schema: () => DataTableV3Schema,
  DataTableV4Schema: () => DataTableV4Schema,
  DatasetCategorySchema: () => DatasetCategoryV7Schema,
  DatasetCategoryV7Schema: () => DatasetCategoryV7Schema,
  DatasetConditionSchema: () => DatasetConditionV6Schema,
  DatasetConditionV6Schema: () => DatasetConditionV6Schema,
  DatasetSchema: () => DatasetV9Schema,
  DatasetTargetSchema: () => DatasetTargetV2Schema,
  DatasetTargetV1Schema: () => DatasetTargetV1Schema,
  DatasetTargetV2Schema: () => DatasetTargetV2Schema,
  DatasetUidSchema: () => DatasetUidSchema,
  DatasetV1Schema: () => DatasetV1Schema,
  DatasetV2Schema: () => DatasetV2Schema,
  DatasetV3Schema: () => DatasetV3Schema,
  DatasetV4Schema: () => DatasetV4Schema,
  DatasetV5Schema: () => DatasetV5Schema,
  DatasetV6Schema: () => DatasetV6Schema,
  DatasetV7Schema: () => DatasetV7Schema,
  DatasetV8Schema: () => DatasetV8Schema,
  DatasetV9Schema: () => DatasetV9Schema,
  Dd2VttSceneMapV1Schema: () => Dd2VttSceneMapV1Schema,
  DialectFontV1Schema: () => DialectFontV1Schema,
  DialectFontV2Schema: () => DialectFontV2Schema,
  DialectSchema: () => DialectV3Schema,
  DialectUidSchema: () => DialectUidSchema,
  DialectV1Schema: () => DialectV1Schema,
  DialectV2Schema: () => DialectV2Schema,
  DialectV3Schema: () => DialectV3Schema,
  ENTITY_IMAGE_RENDITIONS: () => ENTITY_IMAGE_RENDITIONS,
  EntityActionSchema: () => EntityActionV8Schema,
  EntityActionV1Schema: () => EntityActionV1Schema,
  EntityActionV2Schema: () => EntityActionV2Schema,
  EntityActionV3Schema: () => EntityActionV3Schema,
  EntityActionV4Schema: () => EntityActionV4Schema,
  EntityActionV5Schema: () => EntityActionV5Schema,
  EntityActionV6Schema: () => EntityActionV6Schema,
  EntityActionV7Schema: () => EntityActionV7Schema,
  EntityActionV8Schema: () => EntityActionV8Schema,
  EntityAssetSchema: () => EntityAssetV4Schema,
  EntityAssetV1Schema: () => EntityAssetV1Schema,
  EntityAssetV2Schema: () => EntityAssetV2Schema,
  EntityAssetV3Schema: () => EntityAssetV3Schema,
  EntityAssetV4Schema: () => EntityAssetV4Schema,
  EntityBaseSchema: () => EntityBaseV19Schema,
  EntityBaseV10Schema: () => EntityBaseV10Schema,
  EntityBaseV11Schema: () => EntityBaseV11Schema,
  EntityBaseV13Schema: () => EntityBaseV13Schema,
  EntityBaseV15Schema: () => EntityBaseV15Schema,
  EntityBaseV16Schema: () => EntityBaseV16Schema,
  EntityBaseV17Schema: () => EntityBaseV17Schema,
  EntityBaseV18Schema: () => EntityBaseV18Schema,
  EntityBaseV19Schema: () => EntityBaseV19Schema,
  EntityBaseV1Schema: () => EntityBaseV1Schema,
  EntityBaseV2Schema: () => EntityBaseV2Schema,
  EntityBaseV3Schema: () => EntityBaseV3Schema,
  EntityBaseV4Schema: () => EntityBaseV4Schema,
  EntityBaseV5Schema: () => EntityBaseV5Schema,
  EntityBaseV6Schema: () => EntityBaseV6Schema,
  EntityBaseV7Schema: () => EntityBaseV7Schema,
  EntityBaseV8Schema: () => EntityBaseV8Schema,
  EntityBaseV9Schema: () => EntityBaseV9Schema,
  EntityImageFormatSchema: () => EntityImageFormatV5Schema,
  EntityImageFormatV5Schema: () => EntityImageFormatV5Schema,
  EntityImageObjectFitSchema: () => EntityImageObjectFitV5Schema,
  EntityImageObjectFitV5Schema: () => EntityImageObjectFitV5Schema,
  EntityLookupVariableSchema: () => EntityLookupVariableV22Schema,
  EntityLookupVariableV11Schema: () => EntityLookupVariableV11Schema,
  EntityLookupVariableV16Schema: () => EntityLookupVariableV16Schema,
  EntityLookupVariableV22Schema: () => EntityLookupVariableV22Schema,
  EntityLookupVariableV9Schema: () => EntityLookupVariableV9Schema,
  EntityModeSchema: () => EntityModeV35Schema,
  EntityModeUidSchema: () => EntityModeUidSchema,
  EntityModeV31Schema: () => EntityModeV31Schema,
  EntityModeV35Schema: () => EntityModeV35Schema,
  EntityRefVariableSchema: () => EntityRefVariableV22Schema,
  EntityRefVariableV11Schema: () => EntityRefVariableV11Schema,
  EntityRefVariableV16Schema: () => EntityRefVariableV16Schema,
  EntityRefVariableV22Schema: () => EntityRefVariableV22Schema,
  EntityRefVariableV9Schema: () => EntityRefVariableV9Schema,
  EntitySchema: () => EntityV19Schema,
  EntityShortcutRowSchema: () => EntityShortcutRowV31Schema,
  EntityShortcutRowV31Schema: () => EntityShortcutRowV31Schema,
  EntityShortcutSchema: () => EntityShortcutV31Schema,
  EntityShortcutV31Schema: () => EntityShortcutV31Schema,
  EntitySpawnRefVariableSchema: () => EntitySpawnRefVariableV22Schema,
  EntitySpawnRefVariableV12Schema: () => EntitySpawnRefVariableV12Schema,
  EntitySpawnRefVariableV14Schema: () => EntitySpawnRefVariableV14Schema,
  EntitySpawnRefVariableV16Schema: () => EntitySpawnRefVariableV16Schema,
  EntitySpawnRefVariableV22Schema: () => EntitySpawnRefVariableV22Schema,
  EntitySpawnSchema: () => EntitySpawnV3Schema,
  EntitySpawnUidSchema: () => EntitySpawnUidSchema,
  EntitySpawnV1Schema: () => EntitySpawnV1Schema,
  EntitySpawnV2Schema: () => EntitySpawnV2Schema,
  EntitySpawnV3Schema: () => EntitySpawnV3Schema,
  EntitySubtypeSchema: () => EntitySubtypeV43Schema,
  EntitySubtypeUidSchema: () => EntitySubtypeUidSchema,
  EntitySubtypeV30Schema: () => EntitySubtypeV30Schema,
  EntitySubtypeV43Schema: () => EntitySubtypeV43Schema,
  EntityTypeSchema: () => EntityTypeV14Schema,
  EntityTypeV14Schema: () => EntityTypeV14Schema,
  EntityTypeV1Schema: () => EntityTypeV1Schema,
  EntityTypeV2Schema: () => EntityTypeV1Schema,
  EntityTypeV3Schema: () => EntityTypeV1Schema,
  EntityTypeV4Schema: () => EntityTypeV1Schema,
  EntityTypeV5Schema: () => EntityTypeV1Schema,
  EntityTypeV6Schema: () => EntityTypeV1Schema,
  EntityUidSchema: () => EntityUidSchema,
  EntityV10Schema: () => EntityV10Schema,
  EntityV11Schema: () => EntityV11Schema,
  EntityV12Schema: () => EntityV12Schema,
  EntityV13Schema: () => EntityV13Schema,
  EntityV14Schema: () => EntityV14Schema,
  EntityV15Schema: () => EntityV15Schema,
  EntityV16Schema: () => EntityV16Schema,
  EntityV17Schema: () => EntityV17Schema,
  EntityV18Schema: () => EntityV18Schema,
  EntityV19Schema: () => EntityV19Schema,
  EntityV1Schema: () => EntityV1Schema,
  EntityV2Schema: () => EntityV2Schema,
  EntityV3Schema: () => EntityV3Schema,
  EntityV4Schema: () => EntityV4Schema,
  EntityV5Schema: () => EntityV5Schema,
  EntityV6Schema: () => EntityV6Schema,
  EntityV7Schema: () => EntityV7Schema,
  EntityV8Schema: () => EntityV8Schema,
  EntityV9Schema: () => EntityV9Schema,
  EventEntitySchema: () => EventEntityV19Schema,
  EventEntityV10Schema: () => EventEntityV10Schema,
  EventEntityV11Schema: () => EventEntityV11Schema,
  EventEntityV13Schema: () => EventEntityV13Schema,
  EventEntityV15Schema: () => EventEntityV15Schema,
  EventEntityV16Schema: () => EventEntityV16Schema,
  EventEntityV17Schema: () => EventEntityV17Schema,
  EventEntityV18Schema: () => EventEntityV18Schema,
  EventEntityV19Schema: () => EventEntityV19Schema,
  EventEntityV1Schema: () => EventEntityV1Schema,
  EventEntityV2Schema: () => EventEntityV2Schema,
  EventEntityV3Schema: () => EventEntityV3Schema,
  EventEntityV4Schema: () => EventEntityV4Schema,
  EventEntityV5Schema: () => EventEntityV5Schema,
  EventEntityV6Schema: () => EventEntityV6Schema,
  EventEntityV7Schema: () => EventEntityV7Schema,
  EventEntityV8Schema: () => EventEntityV8Schema,
  EventEntityV9Schema: () => EventEntityV9Schema,
  FormulaGameDisplayV14Schema: () => FormulaGameDisplayV14Schema,
  FormulaVariableSchema: () => FormulaVariableV22Schema,
  FormulaVariableV11Schema: () => FormulaVariableV11Schema,
  FormulaVariableV14Schema: () => FormulaVariableV14Schema,
  FormulaVariableV16Schema: () => FormulaVariableV16Schema,
  FormulaVariableV17Schema: () => FormulaVariableV17Schema,
  FormulaVariableV1Schema: () => FormulaVariableV1Schema,
  FormulaVariableV22Schema: () => FormulaVariableV22Schema,
  FormulaVariableV8Schema: () => FormulaVariableV8Schema,
  GameDisplayPortraitV14Schema: () => GameDisplayPortraitV14Schema,
  GameDisplayShapeV14Schema: () => GameDisplayShapeV14Schema,
  GridDataSchema: () => GridDataV1Schema,
  GridDataV1Schema: () => GridDataV1Schema,
  GroupEntitySchema: () => GroupEntityV19Schema,
  GroupEntityV10Schema: () => GroupEntityV10Schema,
  GroupEntityV11Schema: () => GroupEntityV11Schema,
  GroupEntityV13Schema: () => GroupEntityV13Schema,
  GroupEntityV15Schema: () => GroupEntityV15Schema,
  GroupEntityV16Schema: () => GroupEntityV16Schema,
  GroupEntityV17Schema: () => GroupEntityV17Schema,
  GroupEntityV18Schema: () => GroupEntityV18Schema,
  GroupEntityV19Schema: () => GroupEntityV19Schema,
  GroupEntityV1Schema: () => GroupEntityV1Schema,
  GroupEntityV2Schema: () => GroupEntityV2Schema,
  GroupEntityV3Schema: () => GroupEntityV3Schema,
  GroupEntityV4Schema: () => GroupEntityV4Schema,
  GroupEntityV5Schema: () => GroupEntityV5Schema,
  GroupEntityV6Schema: () => GroupEntityV6Schema,
  GroupEntityV7Schema: () => GroupEntityV7Schema,
  GroupEntityV8Schema: () => GroupEntityV8Schema,
  GroupEntityV9Schema: () => GroupEntityV9Schema,
  GroupRankCharacterSchema: () => GroupRankCharacterV1Schema,
  GroupRankCharacterV1Schema: () => GroupRankCharacterV1Schema,
  GroupRankSchema: () => GroupRankV1Schema,
  GroupRankV1Schema: () => GroupRankV1Schema,
  IconCompoSchema: () => IconCompoV1Schema,
  IconCompoSlotConfigSchema: () => IconCompoSlotConfigV1Schema,
  IconCompoSlotConfigV1Schema: () => IconCompoSlotConfigV1Schema,
  IconCompoV1Schema: () => IconCompoV1Schema,
  ImageAssetSchema: () => ImageAssetV4Schema,
  ImageAssetV1Schema: () => ImageAssetV1Schema,
  ImageAssetV2Schema: () => ImageAssetV2Schema,
  ImageAssetV3Schema: () => ImageAssetV3Schema,
  ImageAssetV4Schema: () => ImageAssetV4Schema,
  ImageDimensionsSchema: () => ImageDimensionsV1Schema,
  ImageDimensionsV1Schema: () => ImageDimensionsV1Schema,
  ImageVariableSchema: () => ImageVariableV22Schema,
  ImageVariableV11Schema: () => ImageVariableV11Schema,
  ImageVariableV16Schema: () => ImageVariableV16Schema,
  ImageVariableV22Schema: () => ImageVariableV22Schema,
  ImageVariableV5Schema: () => ImageVariableV5Schema,
  ImageVariableV8Schema: () => ImageVariableV8Schema,
  ItemEntitySchema: () => ItemEntityV19Schema,
  ItemEntityV10Schema: () => ItemEntityV10Schema,
  ItemEntityV11Schema: () => ItemEntityV11Schema,
  ItemEntityV13Schema: () => ItemEntityV13Schema,
  ItemEntityV14Schema: () => ItemEntityV14Schema,
  ItemEntityV15Schema: () => ItemEntityV15Schema,
  ItemEntityV16Schema: () => ItemEntityV16Schema,
  ItemEntityV17Schema: () => ItemEntityV17Schema,
  ItemEntityV18Schema: () => ItemEntityV18Schema,
  ItemEntityV19Schema: () => ItemEntityV19Schema,
  ItemEntityV1Schema: () => ItemEntityV1Schema,
  ItemEntityV2Schema: () => ItemEntityV2Schema,
  ItemEntityV3Schema: () => ItemEntityV3Schema,
  ItemEntityV4Schema: () => ItemEntityV4Schema,
  ItemEntityV5Schema: () => ItemEntityV5Schema,
  ItemEntityV6Schema: () => ItemEntityV6Schema,
  ItemEntityV7Schema: () => ItemEntityV7Schema,
  ItemEntityV8Schema: () => ItemEntityV8Schema,
  ItemEntityV9Schema: () => ItemEntityV9Schema,
  ItemKindSchema: () => ItemKindV47Schema,
  ItemKindV31Schema: () => ItemKindV31Schema,
  ItemKindV47Schema: () => ItemKindV47Schema,
  KNOWN_AUDIO_EXTS: () => KNOWN_AUDIO_EXTS,
  KNOWN_EXTERNAL_AUDIO_PROVIDERS: () => KNOWN_EXTERNAL_AUDIO_PROVIDERS,
  KNOWN_VTT_SOURCE_FORMATS: () => KNOWN_VTT_SOURCE_FORMATS,
  ListOptionSchema: () => ListOptionV35Schema,
  ListOptionV35Schema: () => ListOptionV35Schema,
  MIGRATIONS: () => MIGRATIONS,
  ModeListUpdateSchema: () => ModeListUpdateV35Schema,
  ModeListUpdateV35Schema: () => ModeListUpdateV35Schema,
  NoteEntitySchema: () => NoteEntityV19Schema,
  NoteEntityV10Schema: () => NoteEntityV10Schema,
  NoteEntityV11Schema: () => NoteEntityV11Schema,
  NoteEntityV13Schema: () => NoteEntityV13Schema,
  NoteEntityV15Schema: () => NoteEntityV15Schema,
  NoteEntityV16Schema: () => NoteEntityV16Schema,
  NoteEntityV17Schema: () => NoteEntityV17Schema,
  NoteEntityV18Schema: () => NoteEntityV18Schema,
  NoteEntityV19Schema: () => NoteEntityV19Schema,
  NoteEntityV1Schema: () => NoteEntityV1Schema,
  NoteEntityV2Schema: () => NoteEntityV2Schema,
  NoteEntityV3Schema: () => NoteEntityV3Schema,
  NoteEntityV4Schema: () => NoteEntityV4Schema,
  NoteEntityV5Schema: () => NoteEntityV5Schema,
  NoteEntityV6Schema: () => NoteEntityV6Schema,
  NoteEntityV7Schema: () => NoteEntityV7Schema,
  NoteEntityV8Schema: () => NoteEntityV8Schema,
  NoteEntityV9Schema: () => NoteEntityV9Schema,
  NumberGameDisplayV14Schema: () => NumberGameDisplayV14Schema,
  NumberVariableSchema: () => NumberVariableV22Schema,
  NumberVariableV11Schema: () => NumberVariableV11Schema,
  NumberVariableV13Schema: () => NumberVariableV13Schema,
  NumberVariableV14Schema: () => NumberVariableV14Schema,
  NumberVariableV15Schema: () => NumberVariableV15Schema,
  NumberVariableV16Schema: () => NumberVariableV16Schema,
  NumberVariableV17Schema: () => NumberVariableV17Schema,
  NumberVariableV1Schema: () => NumberVariableV1Schema,
  NumberVariableV22Schema: () => NumberVariableV22Schema,
  NumberVariableV2Schema: () => NumberVariableV2Schema,
  NumberVariableV8Schema: () => NumberVariableV8Schema,
  ObjectFitSchema: () => ObjectFitV6Schema,
  ObjectFitV6Schema: () => ObjectFitV6Schema,
  PageEntitySchema: () => PageEntityV1Schema,
  PageEntityV1Schema: () => PageEntityV1Schema,
  PageSchema: () => PageV1Schema,
  PageStandardSchema: () => PageStandardV1Schema,
  PageStandardV1Schema: () => PageStandardV1Schema,
  PageUidSchema: () => PageUidSchema,
  PageV1Schema: () => PageV1Schema,
  ParentAttributionSchema: () => ParentAttributionV4Schema,
  ParentAttributionV3Schema: () => ParentAttributionV3Schema,
  ParentAttributionV4Schema: () => ParentAttributionV4Schema,
  PipsLayoutSchema: () => PipsLayoutV15Schema,
  PipsLayoutV15Schema: () => PipsLayoutV15Schema,
  PlaceEntitySchema: () => PlaceEntityV19Schema,
  PlaceEntityV10Schema: () => PlaceEntityV10Schema,
  PlaceEntityV11Schema: () => PlaceEntityV11Schema,
  PlaceEntityV13Schema: () => PlaceEntityV13Schema,
  PlaceEntityV15Schema: () => PlaceEntityV15Schema,
  PlaceEntityV16Schema: () => PlaceEntityV16Schema,
  PlaceEntityV17Schema: () => PlaceEntityV17Schema,
  PlaceEntityV18Schema: () => PlaceEntityV18Schema,
  PlaceEntityV19Schema: () => PlaceEntityV19Schema,
  PlaceEntityV1Schema: () => PlaceEntityV1Schema,
  PlaceEntityV2Schema: () => PlaceEntityV2Schema,
  PlaceEntityV3Schema: () => PlaceEntityV3Schema,
  PlaceEntityV4Schema: () => PlaceEntityV4Schema,
  PlaceEntityV5Schema: () => PlaceEntityV5Schema,
  PlaceEntityV6Schema: () => PlaceEntityV6Schema,
  PlaceEntityV7Schema: () => PlaceEntityV7Schema,
  PlaceEntityV8Schema: () => PlaceEntityV8Schema,
  PlaceEntityV9Schema: () => PlaceEntityV9Schema,
  RandomTableRowSchema: () => RandomTableRowV48Schema,
  RandomTableRowUidSchema: () => RandomTableRowUidSchema,
  RandomTableRowV1Schema: () => RandomTableRowV1Schema,
  RandomTableRowV2Schema: () => RandomTableRowV2Schema,
  RandomTableRowV48Schema: () => RandomTableRowV48Schema,
  RandomTableRowV7Schema: () => RandomTableRowV7Schema,
  RandomTableSchema: () => RandomTableV48Schema,
  RandomTableUidSchema: () => RandomTableUidSchema,
  RandomTableV1Schema: () => RandomTableV1Schema,
  RandomTableV2Schema: () => RandomTableV2Schema,
  RandomTableV48Schema: () => RandomTableV48Schema,
  RandomTableV7Schema: () => RandomTableV7Schema,
  RequirementSchema: () => RequirementV1Schema,
  RequirementSourceSchema: () => RequirementSourceV1Schema,
  RequirementSourceV1Schema: () => RequirementSourceV1Schema,
  RequirementV1Schema: () => RequirementV1Schema,
  RollVariableSchema: () => RollVariableV23Schema,
  RollVariableV10Schema: () => RollVariableV10Schema,
  RollVariableV11Schema: () => RollVariableV11Schema,
  RollVariableV16Schema: () => RollVariableV16Schema,
  RollVariableV18Schema: () => RollVariableV18Schema,
  RollVariableV19Schema: () => RollVariableV19Schema,
  RollVariableV1Schema: () => RollVariableV1Schema,
  RollVariableV20Schema: () => RollVariableV20Schema,
  RollVariableV21Schema: () => RollVariableV21Schema,
  RollVariableV22Schema: () => RollVariableV22Schema,
  RollVariableV23Schema: () => RollVariableV23Schema,
  RollVariableV8Schema: () => RollVariableV8Schema,
  SCHEMA_BY_VERSION: () => SCHEMA_BY_VERSION,
  SceneBackgroundBaseSchema: () => SceneBackgroundBaseV2Schema,
  SceneBackgroundBaseV1Schema: () => SceneBackgroundBaseV1Schema,
  SceneBackgroundBaseV2Schema: () => SceneBackgroundBaseV2Schema,
  SceneBackgroundSchema: () => SceneBackgroundV5Schema,
  SceneBackgroundUidSchema: () => SceneBackgroundUidSchema,
  SceneBackgroundV1Schema: () => SceneBackgroundV1Schema,
  SceneBackgroundV2Schema: () => SceneBackgroundV2Schema,
  SceneBackgroundV3Schema: () => SceneBackgroundV3Schema,
  SceneBackgroundV4Schema: () => SceneBackgroundV4Schema,
  SceneBackgroundV5Schema: () => SceneBackgroundV5Schema,
  SceneGameModeV1Schema: () => SceneGameModeV1Schema,
  SceneMapBaseSchema: () => SceneMapBaseV2Schema,
  SceneMapBaseV1Schema: () => SceneMapBaseV1Schema,
  SceneMapBaseV2Schema: () => SceneMapBaseV2Schema,
  SceneMapSchema: () => SceneMapV5Schema,
  SceneMapUidSchema: () => SceneMapUidSchema,
  SceneMapV1Schema: () => SceneMapV1Schema,
  SceneMapV2Schema: () => SceneMapV2Schema,
  SceneMapV3Schema: () => SceneMapV3Schema,
  SceneMapV4Schema: () => SceneMapV4Schema,
  SceneMapV5Schema: () => SceneMapV5Schema,
  SceneSchema: () => SceneV2Schema,
  SceneUidSchema: () => SceneUidSchema,
  SceneV1Schema: () => SceneV1Schema,
  SceneV2Schema: () => SceneV2Schema,
  SheetSchema: () => SheetV9Schema,
  SheetUidSchema: () => SheetUidSchema,
  SheetV2Schema: () => SheetV2Schema,
  SheetV3Schema: () => SheetV3Schema,
  SheetV5Schema: () => SheetV5Schema,
  SheetV6Schema: () => SheetV6Schema,
  SheetV7Schema: () => SheetV7Schema,
  SheetV8Schema: () => SheetV8Schema,
  SheetV9Schema: () => SheetV9Schema,
  ShortcutActionFromSchema: () => ShortcutActionFromV31Schema,
  ShortcutActionFromV31Schema: () => ShortcutActionFromV31Schema,
  SidesSchema: () => SidesV6Schema,
  SidesV6Schema: () => SidesV6Schema,
  SpawnOwnerSchema: () => SpawnOwnerV2Schema,
  SpawnOwnerV2Schema: () => SpawnOwnerV2Schema,
  SpawnRefGameDisplaySchema: () => SpawnRefGameDisplayV14Schema,
  SpawnRefGameDisplayV14Schema: () => SpawnRefGameDisplayV14Schema,
  StackOrderEntrySchema: () => StackOrderEntryV31Schema,
  StackOrderEntryV31Schema: () => StackOrderEntryV31Schema,
  StoryEntitySchema: () => StoryEntityV19Schema,
  StoryEntityV10Schema: () => StoryEntityV10Schema,
  StoryEntityV11Schema: () => StoryEntityV11Schema,
  StoryEntityV13Schema: () => StoryEntityV13Schema,
  StoryEntityV15Schema: () => StoryEntityV15Schema,
  StoryEntityV16Schema: () => StoryEntityV16Schema,
  StoryEntityV17Schema: () => StoryEntityV17Schema,
  StoryEntityV18Schema: () => StoryEntityV18Schema,
  StoryEntityV19Schema: () => StoryEntityV19Schema,
  StoryEntityV1Schema: () => StoryEntityV1Schema,
  StoryEntityV2Schema: () => StoryEntityV2Schema,
  StoryEntityV3Schema: () => StoryEntityV3Schema,
  StoryEntityV4Schema: () => StoryEntityV4Schema,
  StoryEntityV5Schema: () => StoryEntityV5Schema,
  StoryEntityV6Schema: () => StoryEntityV6Schema,
  StoryEntityV7Schema: () => StoryEntityV7Schema,
  StoryEntityV8Schema: () => StoryEntityV8Schema,
  StoryEntityV9Schema: () => StoryEntityV9Schema,
  StyleSchema: () => StyleV6Schema,
  StyleV1Schema: () => StyleV1Schema,
  StyleV2Schema: () => StyleV2Schema,
  StyleV3Schema: () => StyleV3Schema,
  StyleV4Schema: () => StyleV4Schema,
  StyleV5Schema: () => StyleV5Schema,
  StyleV6Schema: () => StyleV6Schema,
  SystemVariableUidSchema: () => SystemVariableUidV47Schema,
  SystemVariableUidV31Schema: () => SystemVariableUidV31Schema,
  SystemVariableUidV47Schema: () => SystemVariableUidV47Schema,
  TagCategorySchema: () => TagCategoryV2Schema,
  TagCategoryUidSchema: () => TagCategoryUidSchema,
  TagCategoryV1Schema: () => TagCategoryV1Schema,
  TagCategoryV2Schema: () => TagCategoryV2Schema,
  TagSchema: () => TagV3Schema,
  TagUidSchema: () => TagUidSchema,
  TagV1Schema: () => TagV1Schema,
  TagV2Schema: () => TagV2Schema,
  TagV3Schema: () => TagV3Schema,
  TextVariableSchema: () => TextVariableV22Schema,
  TextVariableV11Schema: () => TextVariableV11Schema,
  TextVariableV16Schema: () => TextVariableV16Schema,
  TextVariableV1Schema: () => TextVariableV1Schema,
  TextVariableV22Schema: () => TextVariableV22Schema,
  TextVariableV8Schema: () => TextVariableV8Schema,
  ThemeSchema: () => ThemeV25Schema,
  ThemeStyleSchema: () => ThemeStyleV25Schema,
  ThemeStyleV25Schema: () => ThemeStyleV25Schema,
  ThemeTagStyleSchema: () => ThemeTagStyleV25Schema,
  ThemeTagStyleV25Schema: () => ThemeTagStyleV25Schema,
  ThemeV25Schema: () => ThemeV25Schema,
  TranslatableTextSchema: () => TranslatableTextV2Schema,
  TranslatableTextV2Schema: () => TranslatableTextV2Schema,
  VariableBaseSchema: () => VariableBaseV8Schema,
  VariableBaseV1Schema: () => VariableBaseV1Schema,
  VariableBaseV8Schema: () => VariableBaseV8Schema,
  VariableChoiceUidSchema: () => VariableChoiceUidSchema,
  VariableDataValueSchema: () => VariableDataValueV1Schema,
  VariableDataValueV1Schema: () => VariableDataValueV1Schema,
  VariableLabelV27Schema: () => VariableLabelV27Schema,
  VariableSchema: () => VariableV23Schema,
  VariableUidSchema: () => VariableUidSchema,
  VariableUpdateSchema: () => VariableUpdateV26Schema,
  VariableUpdateV26Schema: () => VariableUpdateV26Schema,
  VariableV10Schema: () => VariableV10Schema,
  VariableV11Schema: () => VariableV11Schema,
  VariableV12Schema: () => VariableV12Schema,
  VariableV13Schema: () => VariableV13Schema,
  VariableV14Schema: () => VariableV14Schema,
  VariableV15Schema: () => VariableV15Schema,
  VariableV16Schema: () => VariableV16Schema,
  VariableV17Schema: () => VariableV17Schema,
  VariableV18Schema: () => VariableV18Schema,
  VariableV19Schema: () => VariableV19Schema,
  VariableV1Schema: () => VariableV1Schema,
  VariableV20Schema: () => VariableV20Schema,
  VariableV21Schema: () => VariableV21Schema,
  VariableV22Schema: () => VariableV22Schema,
  VariableV23Schema: () => VariableV23Schema,
  VariableV2Schema: () => VariableV2Schema,
  VariableV5Schema: () => VariableV5Schema,
  VariableV6Schema: () => VariableV6Schema,
  VariableV7Schema: () => VariableV7Schema,
  VariableV8Schema: () => VariableV8Schema,
  VariableV9Schema: () => VariableV9Schema,
  VariablesDataRecordSchema: () => VariablesDataRecordV1Schema,
  VariablesDataRecordV1Schema: () => VariablesDataRecordV1Schema,
  VehicleEntitySchema: () => VehicleEntityV19Schema,
  VehicleEntityV14Schema: () => VehicleEntityV14Schema,
  VehicleEntityV15Schema: () => VehicleEntityV15Schema,
  VehicleEntityV16Schema: () => VehicleEntityV16Schema,
  VehicleEntityV17Schema: () => VehicleEntityV17Schema,
  VehicleEntityV18Schema: () => VehicleEntityV18Schema,
  VehicleEntityV19Schema: () => VehicleEntityV19Schema,
  VideoAssetSchema: () => VideoAssetV4Schema,
  VideoAssetV1Schema: () => VideoAssetV1Schema,
  VideoAssetV2Schema: () => VideoAssetV2Schema,
  VideoAssetV3Schema: () => VideoAssetV3Schema,
  VideoAssetV4Schema: () => VideoAssetV4Schema,
  WidgetActionRollSchema: () => WidgetActionRollV9Schema,
  WidgetActionRollV16Schema: () => WidgetActionRollV16Schema,
  WidgetActionRollV17Schema: () => WidgetActionRollV17Schema,
  WidgetActionRollV18Schema: () => WidgetActionRollV18Schema,
  WidgetActionRollV8Schema: () => WidgetActionRollV8Schema,
  WidgetActionRollV9Schema: () => WidgetActionRollV9Schema,
  WidgetBackgroundSchema: () => WidgetBackgroundV6Schema,
  WidgetBackgroundV6Schema: () => WidgetBackgroundV6Schema,
  WidgetBarSchema: () => WidgetBarV1Schema,
  WidgetBarV1Schema: () => WidgetBarV1Schema,
  WidgetBaseSchema: () => WidgetBaseV1Schema,
  WidgetBaseV1Schema: () => WidgetBaseV1Schema,
  WidgetBigNumberSchema: () => WidgetBigNumberV46Schema,
  WidgetBigNumberV19Schema: () => WidgetBigNumberV19Schema,
  WidgetBigNumberV1Schema: () => WidgetBigNumberV1Schema,
  WidgetBigNumberV46Schema: () => WidgetBigNumberV46Schema,
  WidgetBulletListSchema: () => WidgetBulletListV1Schema,
  WidgetBulletListV1Schema: () => WidgetBulletListV1Schema,
  WidgetEmptySchema: () => WidgetEmptyV1Schema,
  WidgetEmptyV1Schema: () => WidgetEmptyV1Schema,
  WidgetEntityGridSchema: () => WidgetEntityGridV14Schema,
  WidgetEntityGridV10Schema: () => WidgetEntityGridV10Schema,
  WidgetEntityGridV14Schema: () => WidgetEntityGridV14Schema,
  WidgetEntityGridV16Schema: () => WidgetEntityGridV16Schema,
  WidgetEntityGridV17Schema: () => WidgetEntityGridV17Schema,
  WidgetEntityGridV18Schema: () => WidgetEntityGridV18Schema,
  WidgetEntityImageSchema: () => WidgetEntityImageV6Schema,
  WidgetEntityImageV5Schema: () => WidgetEntityImageV5Schema,
  WidgetInlineListSchema: () => WidgetInlineListV1Schema,
  WidgetInlineListV1Schema: () => WidgetInlineListV1Schema,
  WidgetLaneV17Schema: () => WidgetLaneV17Schema,
  WidgetPipsSchema: () => WidgetPipsV18Schema,
  WidgetPipsV15Schema: () => WidgetPipsV15Schema,
  WidgetPipsV16Schema: () => WidgetPipsV16Schema,
  WidgetPipsV17Schema: () => WidgetPipsV17Schema,
  WidgetPipsV18Schema: () => WidgetPipsV18Schema,
  WidgetPipsV1Schema: () => WidgetPipsV1Schema,
  WidgetPlainTextSchema: () => WidgetPlainTextV1Schema,
  WidgetPlainTextV1Schema: () => WidgetPlainTextV1Schema,
  WidgetSchema: () => WidgetV46Schema,
  WidgetSlotSchema: () => WidgetSlotV18Schema,
  WidgetSlotV18Schema: () => WidgetSlotV18Schema,
  WidgetToggleSchema: () => WidgetToggleV1Schema,
  WidgetToggleV1Schema: () => WidgetToggleV1Schema,
  WidgetUidSchema: () => WidgetUidSchema,
  WidgetV10Schema: () => WidgetV10Schema,
  WidgetV11Schema: () => WidgetV11Schema,
  WidgetV12Schema: () => WidgetV12Schema,
  WidgetV13Schema: () => WidgetV13Schema,
  WidgetV14Schema: () => WidgetV14Schema,
  WidgetV15Schema: () => WidgetV15Schema,
  WidgetV16Schema: () => WidgetV16Schema,
  WidgetV17Schema: () => WidgetV17Schema,
  WidgetV18Schema: () => WidgetV18Schema,
  WidgetV19Schema: () => WidgetV19Schema,
  WidgetV1Schema: () => WidgetV1Schema,
  WidgetV46Schema: () => WidgetV46Schema,
  WidgetV5Schema: () => WidgetV5Schema,
  WidgetV7Schema: () => WidgetV7Schema,
  WidgetV8Schema: () => WidgetV8Schema,
  WidgetV9Schema: () => WidgetV9Schema,
  WidgetWheelSchema: () => WidgetWheelV7Schema,
  WithArchiveSchema: () => WithArchiveV2Schema,
  WithArchiveV1Schema: () => WithArchiveV1Schema,
  WithArchiveV2Schema: () => WithArchiveV2Schema,
  WithAreaSchema: () => WithAreaV1Schema,
  WithAreaV1Schema: () => WithAreaV1Schema,
  WithArtistCreditSchema: () => WithArtistCreditV1Schema,
  WithArtistCreditV1Schema: () => WithArtistCreditV1Schema,
  WithAssetsSchema: () => WithAssetsV1Schema,
  WithAssetsV1Schema: () => WithAssetsV1Schema,
  WithAudioUrlsSchema: () => WithAudioUrlsV2Schema,
  WithAudioUrlsV1Schema: () => WithAudioUrlsV1Schema,
  WithAudioUrlsV2Schema: () => WithAudioUrlsV2Schema,
  WithCreditSchema: () => WithCreditV1Schema,
  WithCreditV1Schema: () => WithCreditV1Schema,
  WithDataSchema: () => WithDataV1Schema,
  WithDataV1Schema: () => WithDataV1Schema,
  WithIconV1Schema: () => WithIconV1Schema,
  WithImagesUrlsSchema: () => WithImagesUrlsV2Schema,
  WithImagesUrlsV1Schema: () => WithImagesUrlsV1Schema,
  WithImagesUrlsV2Schema: () => WithImagesUrlsV2Schema,
  WithImagesUrlsV3Schema: () => WithImagesUrlsV3Schema,
  WithLocalizedNameSchema: () => WithLocalizedNameV2Schema,
  WithLocalizedNameV2Schema: () => WithLocalizedNameV2Schema,
  WithNameSchema: () => WithNameV1Schema,
  WithNameV1Schema: () => WithNameV1Schema,
  WithPagesSchema: () => WithPagesV2Schema,
  WithPagesV1Schema: () => WithPagesV1Schema,
  WithPagesV2Schema: () => WithPagesV2Schema,
  WithPositionSchema: () => WithPositionV1Schema,
  WithPositionV1Schema: () => WithPositionV1Schema,
  WithScenesSchema: () => WithScenesV2Schema,
  WithScenesV1Schema: () => WithScenesV1Schema,
  WithScenesV2Schema: () => WithScenesV2Schema,
  WithStyleSchema: () => WithStyleV6Schema,
  WithStyleV1Schema: () => WithStyleV1Schema,
  WithStyleV2Schema: () => WithStyleV2Schema,
  WithStyleV3Schema: () => WithStyleV3Schema,
  WithStyleV4Schema: () => WithStyleV4Schema,
  WithStyleV5Schema: () => WithStyleV5Schema,
  WithStyleV6Schema: () => WithStyleV6Schema,
  WithVideoUrlsSchema: () => WithVideoUrlsV2Schema,
  WithVideoUrlsV1Schema: () => WithVideoUrlsV1Schema,
  WithVideoUrlsV2Schema: () => WithVideoUrlsV2Schema,
  WithWidgetActionsSchema: () => WithWidgetActionsV8Schema,
  WithWidgetActionsV8Schema: () => WithWidgetActionsV8Schema,
  migrate: () => migrate
});
module.exports = __toCommonJS(index_exports);

// src/version.ts
var BYPP_FORMAT_VERSION = 51;
var BYPP_FORMAT_EXT = "bypp";

// src/schemas/bypp.v51.schema.ts
var import_v3153 = require("zod/v3");

// src/models/artist.v33.schema.ts
var import_v334 = require("zod/v3");

// src/schemas/bypp.v3.schema.ts
var import_v333 = require("zod/v3");

// src/models/asset.v1.schema.ts
var import_v36 = require("zod/v3");

// src/mixins/with-audio-urls.v1.schema.ts
var import_v3 = require("zod/v3");
var WithAudioUrlsV1Schema = import_v3.z.object({
  audioUrl: import_v3.z.string().optional(),
  audioDurationSeconds: import_v3.z.number().optional(),
  audioExt: import_v3.z.enum(["mp3", "ogg"]).optional()
});

// src/mixins/with-images-urls.v1.schema.ts
var import_v32 = require("zod/v3");
var WithImagesUrlsV1Schema = import_v32.z.object({
  originalUrl: import_v32.z.string().optional(),
  thumbnailUrl: import_v32.z.string().optional(),
  squareUrl: import_v32.z.string().optional(),
  closeupUrl: import_v32.z.string().optional()
});

// src/mixins/with-name.v1.schema.ts
var import_v33 = require("zod/v3");
var WithNameV1Schema = import_v33.z.object({
  name: import_v33.z.string()
});

// src/mixins/with-video-urls.v1.schema.ts
var import_v34 = require("zod/v3");
var ImageDimensionsV1Schema = import_v34.z.object({
  width: import_v34.z.number(),
  height: import_v34.z.number()
});
var WithVideoUrlsV1Schema = import_v34.z.object({
  videoUrl: import_v34.z.string().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/uid.ts
var import_v35 = require("zod/v3");
var EntityUidSchema = import_v35.z.string();
var PageUidSchema = import_v35.z.string();
var ChunkUidSchema = import_v35.z.string();
var DatasetUidSchema = import_v35.z.string();
var VariableUidSchema = import_v35.z.string();
var WidgetUidSchema = import_v35.z.string();
var RandomTableUidSchema = import_v35.z.string();
var RandomTableRowUidSchema = import_v35.z.string();
var TagUidSchema = import_v35.z.string();
var TagCategoryUidSchema = import_v35.z.string();
var SceneUidSchema = import_v35.z.string();
var SceneMapUidSchema = import_v35.z.string();
var SceneBackgroundUidSchema = import_v35.z.string();
var AssetUidSchema = import_v35.z.string();
var DialectUidSchema = import_v35.z.string();
var SheetUidSchema = import_v35.z.string();
var EntityTokenUidSchema = import_v35.z.string();
var VariableChoiceUidSchema = import_v35.z.string();
var DataTableUidSchema = import_v35.z.string();
var DataTableRowUidSchema = import_v35.z.string();
var DataTableColumnUidSchema = import_v35.z.string();
var EntityActionUidSchema = import_v35.z.string();
var EntitySpawnUidSchema = import_v35.z.string();
var EntitySubtypeUidSchema = import_v35.z.string();
var EntityModeUidSchema = import_v35.z.string();
var DatasetCategoryUidSchema = import_v35.z.string();
var ArtistUidSchema = import_v35.z.string();
var AttributesSetUidSchema = import_v35.z.string();
var AttributesSetLaneUidSchema = import_v35.z.string();

// src/models/asset.v1.schema.ts
var AssetBaseV1Schema = import_v36.z.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV1Schema = AssetBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_v36.z.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV1Schema = AssetBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: import_v36.z.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV1Schema = AssetBaseV1Schema.merge(
  WithAudioUrlsV1Schema
).extend({
  type: import_v36.z.literal("audio")
});
var AudioExternalAssetV1Schema = AssetBaseV1Schema.extend({
  type: import_v36.z.literal("audio-external"),
  youtubeVideoId: import_v36.z.string(),
  thumbnailUrl: import_v36.z.string(),
  durationSeconds: import_v36.z.number()
});
var EntityAssetV1Schema = AssetBaseV1Schema.extend({
  type: import_v36.z.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV1Schema = import_v36.z.discriminatedUnion("type", [
  ImageAssetV1Schema,
  VideoAssetV1Schema,
  AudioAssetV1Schema,
  AudioExternalAssetV1Schema,
  EntityAssetV1Schema
]);

// src/models/chunk.v1.schema.ts
var import_v37 = require("zod/v3");
var ChunkBlockStyleV1Schema = import_v37.z.enum([
  "gm-tips",
  "more-info",
  "warning",
  "quote",
  "note",
  "tip",
  "info",
  "rule"
]);
var ChunkHeadingModeV1Schema = import_v37.z.enum(["inside", "outside"]);
var ChunkHeadingLevelV1Schema = import_v37.z.union([
  import_v37.z.literal(1),
  import_v37.z.literal(2),
  import_v37.z.literal(3),
  import_v37.z.literal(4)
]);
var ChunkBaseV1Schema = import_v37.z.object({
  uid: ChunkUidSchema,
  name: import_v37.z.string().nullable().optional(),
  blockStyle: ChunkBlockStyleV1Schema.nullable().optional(),
  headingLevel: ChunkHeadingLevelV1Schema.nullable().optional(),
  headingMode: ChunkHeadingModeV1Schema.nullable().optional()
});
var ChunkTextV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("text"),
  content: import_v37.z.string(),
  mentionedEntitiesUids: import_v37.z.array(EntityUidSchema).optional()
});
var ChunkTextProxyV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("gallery"),
  assetUids: import_v37.z.array(AssetUidSchema)
});
var ChunkRandomV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: import_v37.z.boolean().optional()
});
var ChunkV1Schema = import_v37.z.discriminatedUnion("type", [
  ChunkTextV1Schema,
  ChunkTextProxyV1Schema,
  ChunkGalleryV1Schema,
  ChunkRandomV1Schema
]);

// src/models/data-table.v2.schema.ts
var import_v311 = require("zod/v3");

// src/mixins/translatable-text.v2.schema.ts
var import_v38 = require("zod/v3");
var TranslatableTextV2Schema = import_v38.z.record(import_v38.z.string(), import_v38.z.string());

// src/mixins/with-localized-name.v2.schema.ts
var import_v39 = require("zod/v3");
var WithLocalizedNameV2Schema = import_v39.z.object({
  name: TranslatableTextV2Schema
});

// src/models/variable.v1.schema.ts
var import_v310 = require("zod/v3");
var ChoiceOptionV1Schema = import_v310.z.object({
  uid: VariableChoiceUidSchema,
  label: import_v310.z.string(),
  icon: import_v310.z.string().optional(),
  value: import_v310.z.number().optional()
});
var VariableBaseV1Schema = import_v310.z.object({ uid: VariableUidSchema }).merge(WithNameV1Schema).extend({
  datasetsUids: import_v310.z.array(DatasetUidSchema),
  isMandatory: import_v310.z.boolean().optional(),
  isHiddenFromSheet: import_v310.z.boolean().optional(),
  label: import_v310.z.string().optional()
});
var NumberVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("number"),
  defaultValue: import_v310.z.number().optional()
});
var TextVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("text"),
  maxChars: import_v310.z.number().optional(),
  defaultValue: import_v310.z.string().optional()
});
var BooleanVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("boolean"),
  defaultValue: import_v310.z.boolean().optional()
});
var ChoiceVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("choice"),
  options: import_v310.z.array(ChoiceOptionV1Schema).optional(),
  isMultiple: import_v310.z.boolean().optional(),
  hasNumericValue: import_v310.z.boolean().optional(),
  hasIcon: import_v310.z.boolean().optional(),
  defaultOptionUids: import_v310.z.array(VariableChoiceUidSchema).optional()
});
var FormulaVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("formula"),
  formula: import_v310.z.string().optional(),
  depsVariablesUid: import_v310.z.array(VariableUidSchema).optional()
});
var IconCompoSlotConfigV1Schema = import_v310.z.object({
  icon: import_v310.z.string().nullable(),
  size: import_v310.z.number().optional(),
  rotate: import_v310.z.number().optional(),
  revert: import_v310.z.boolean().optional()
});
var IconCompoV1Schema = import_v310.z.record(
  import_v310.z.string(),
  IconCompoSlotConfigV1Schema
);
var ActionVisualV1Schema = import_v310.z.discriminatedUnion("type", [
  import_v310.z.object({ type: import_v310.z.literal("awesome"), icon: import_v310.z.string() }),
  import_v310.z.object({ type: import_v310.z.literal("compo"), icons: IconCompoV1Schema })
]);
var RollVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("roll"),
  diceFormula: import_v310.z.string().optional(),
  depsVariablesUid: import_v310.z.array(VariableUidSchema).optional(),
  visual: ActionVisualV1Schema.optional(),
  hue: import_v310.z.number().nullable().optional()
});
var VariableV1Schema = import_v310.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema
]);

// src/models/data-table.v2.schema.ts
var DataTableColumnBaseV2Schema = import_v311.z.object({
  uid: DataTableColumnUidSchema,
  label: TranslatableTextV2Schema.optional(),
  icon: import_v311.z.string().optional(),
  isMandatory: import_v311.z.boolean().optional()
});
var DataTableColumnNumberV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: import_v311.z.literal("number"),
    defaultNumber: import_v311.z.number().optional()
  }
);
var DataTableColumnTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("text"),
  maxChars: import_v311.z.number().optional(),
  defaultValue: import_v311.z.string().optional()
});
var DataTableColumnBooleanV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("boolean"),
  defaultBoolean: import_v311.z.boolean().optional()
});
var DataTableColumnChoiceV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: import_v311.z.literal("choice"),
    options: import_v311.z.array(ChoiceOptionV1Schema).optional(),
    isMultiple: import_v311.z.boolean().optional(),
    hasNumericValue: import_v311.z.boolean().optional(),
    hasIcon: import_v311.z.boolean().optional()
  }
);
var DataTableColumnIconV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("icon"),
  defaultIcon: import_v311.z.string().optional()
});
var DataTableColumnTranslatableTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("translatableText"),
  defaultValue: TranslatableTextV2Schema.optional()
});
var DataTableColumnDataTableRefV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: import_v311.z.boolean().optional(),
  defaultRowUids: import_v311.z.array(DataTableRowUidSchema).optional()
});
var DataTableColumnDataTableLookupV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("dataTableLookup"),
  sourceColumnUid: DataTableColumnUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: import_v311.z.array(DataTableColumnUidSchema).optional(),
  multiAggregator: import_v311.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_v311.z.string().optional()
});
var DataTableColumnV2Schema = import_v311.z.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableCellValueV2Schema = import_v311.z.union([
  import_v311.z.string(),
  import_v311.z.number(),
  import_v311.z.boolean(),
  import_v311.z.array(import_v311.z.string()),
  TranslatableTextV2Schema,
  import_v311.z.null()
]);
var DataTableRowV2Schema = import_v311.z.object({
  uid: DataTableRowUidSchema,
  data: import_v311.z.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV2Schema = import_v311.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_v311.z.string().nullable().optional(),
  weight: import_v311.z.number().optional(),
  adminOnly: import_v311.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_v311.z.array(DataTableColumnV2Schema),
  rows: import_v311.z.array(DataTableRowV2Schema)
});

// src/models/dataset.v1.schema.ts
var import_v318 = require("zod/v3");

// src/models/entity.v1.schema.ts
var import_v317 = require("zod/v3");

// src/mixins/with-archive.v1.schema.ts
var import_v312 = require("zod/v3");
var WithArchiveV1Schema = import_v312.z.object({
  isArchived: import_v312.z.boolean()
});

// src/mixins/with-assets.v1.schema.ts
var import_v313 = require("zod/v3");
var WithAssetsV1Schema = import_v313.z.object({
  assetUids: import_v313.z.array(AssetUidSchema).optional()
});

// src/mixins/with-data.v1.schema.ts
var import_v314 = require("zod/v3");
var VariableDataValueV1Schema = import_v314.z.union([
  import_v314.z.string(),
  import_v314.z.number(),
  import_v314.z.boolean(),
  import_v314.z.array(VariableChoiceUidSchema),
  import_v314.z.null()
]);
var VariablesDataRecordV1Schema = import_v314.z.record(
  VariableUidSchema,
  VariableDataValueV1Schema
);
var WithDataV1Schema = import_v314.z.object({
  data: VariablesDataRecordV1Schema.optional()
});

// src/mixins/with-pages.v1.schema.ts
var import_v315 = require("zod/v3");
var WithPagesV1Schema = import_v315.z.object({
  pagesOrder: import_v315.z.array(PageUidSchema)
});

// src/mixins/with-scenes.v1.schema.ts
var import_v316 = require("zod/v3");
var WithScenesV1Schema = import_v316.z.object({
  scenesUids: import_v316.z.array(SceneUidSchema)
});

// src/models/entity.v1.schema.ts
var EntityTypeV1Schema = import_v317.z.enum([
  "character",
  "creature",
  "place",
  "group",
  "item",
  "ability",
  "event",
  "story",
  "note"
]);
var GroupRankCharacterV1Schema = import_v317.z.object({
  entityUid: EntityUidSchema,
  label: import_v317.z.string()
});
var GroupRankV1Schema = import_v317.z.object({
  label: import_v317.z.string(),
  characters: import_v317.z.array(GroupRankCharacterV1Schema)
});
var EntityBaseV1Schema = import_v317.z.object({
  uid: EntityUidSchema,
  displayName: import_v317.z.string().nullable(),
  description: import_v317.z.string().nullable(),
  tagsUid: import_v317.z.array(TagUidSchema),
  sheetOverrides: import_v317.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV1Schema).merge(WithArchiveV1Schema).merge(WithPagesV1Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("character")
});
var CreatureEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("creature")
});
var GroupEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("group"),
  ranks: import_v317.z.array(GroupRankV1Schema),
  charactersUids: import_v317.z.array(EntityUidSchema)
});
var PlaceEntityV1Schema = EntityBaseV1Schema.merge(
  WithScenesV1Schema
).extend({ type: import_v317.z.literal("place") });
var ItemEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("item")
});
var NoteEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("note")
});
var AbilityEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("ability")
});
var StoryEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("story")
});
var EventEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("event")
});
var EntityV1Schema = import_v317.z.discriminatedUnion("type", [
  CharacterEntityV1Schema,
  CreatureEntityV1Schema,
  GroupEntityV1Schema,
  PlaceEntityV1Schema,
  ItemEntityV1Schema,
  NoteEntityV1Schema,
  AbilityEntityV1Schema,
  StoryEntityV1Schema,
  EventEntityV1Schema
]);

// src/models/dataset.v1.schema.ts
var DatasetTargetV1Schema = import_v318.z.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV1Schema = import_v318.z.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: import_v318.z.number().optional(),
  targets: import_v318.z.array(DatasetTargetV1Schema),
  targetTagsGroup: import_v318.z.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dialect.v1.schema.ts
var import_v319 = require("zod/v3");
var DialectFontV1Schema = import_v319.z.object({
  fontFamily: import_v319.z.string(),
  fontUrl: import_v319.z.string()
});
var DialectV1Schema = import_v319.z.object({
  uid: DialectUidSchema,
  name: import_v319.z.string(),
  font: DialectFontV1Schema,
  order: import_v319.z.number().optional(),
  spokenByEntitiesUids: import_v319.z.array(EntityUidSchema)
});

// src/models/page.v1.schema.ts
var import_v320 = require("zod/v3");
var PageStandardV1Schema = import_v320.z.object({ uid: PageUidSchema }).merge(WithNameV1Schema).extend({
  type: import_v320.z.literal("standard"),
  chunksOrder: import_v320.z.array(ChunkUidSchema)
});
var PageEntityV1Schema = import_v320.z.object({
  uid: PageUidSchema,
  type: import_v320.z.literal("entity"),
  entityUid: EntityUidSchema
});
var PageV1Schema = import_v320.z.discriminatedUnion("type", [
  PageStandardV1Schema,
  PageEntityV1Schema
]);

// src/models/random-table.v1.schema.ts
var import_v321 = require("zod/v3");
var RandomTableRowV1Schema = import_v321.z.object({
  uid: RandomTableRowUidSchema,
  range: import_v321.z.number(),
  content: import_v321.z.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV1Schema = import_v321.z.object({
  uid: RandomTableUidSchema,
  title: import_v321.z.string(),
  rows: import_v321.z.array(RandomTableRowV1Schema)
});

// src/models/scene.v1.schema.ts
var import_v322 = require("zod/v3");
var SceneGameModeV1Schema = import_v322.z.enum(["2d_vtt", "3d_vtt", "totm"]);
var SceneV1Schema = import_v322.z.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.nullable().optional(),
  backgroundUid: SceneBackgroundUidSchema.nullable().optional(),
  lightPositionX: import_v322.z.number().optional(),
  lightPositionY: import_v322.z.number().optional(),
  lightPositionZ: import_v322.z.number().optional(),
  lightIntensity: import_v322.z.number().optional(),
  lightColor: import_v322.z.string().optional(),
  useCustomLightPosition: import_v322.z.boolean().optional(),
  indoorLight: import_v322.z.boolean().optional(),
  weather: import_v322.z.enum(["none", "fog", "dark"]).nullable().optional(),
  gameMode: SceneGameModeV1Schema.optional()
});

// src/models/scene-background.v1.schema.ts
var import_v323 = require("zod/v3");
var SceneBackgroundBaseV1Schema = import_v323.z.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: import_v323.z.number().optional()
});
var CustomImageSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithImagesUrlsV1Schema).extend({
  type: import_v323.z.literal("customImage")
});
var CustomVideoSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithVideoUrlsV1Schema).extend({
  type: import_v323.z.literal("customVideo")
});
var SceneBackgroundV1Schema = import_v323.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV1Schema
]);

// src/models/scene-map.v1.schema.ts
var import_v324 = require("zod/v3");
var GridDataV1Schema = import_v324.z.object({
  type: import_v324.z.enum(["square", "hexv", "hexh"]),
  size: import_v324.z.number(),
  sizeInUnit: import_v324.z.number(),
  measureUnit: import_v324.z.string(),
  lineWidth: import_v324.z.number(),
  color: import_v324.z.string().nullable().optional(),
  offset: import_v324.z.object({ x: import_v324.z.number(), z: import_v324.z.number() })
});
var SceneMapBaseV1Schema = import_v324.z.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema
});
var CustomImageSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_v324.z.literal("customImage")
});
var CustomVideoSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: import_v324.z.literal("customVideo")
});
var Dd2VttSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_v324.z.literal("dd2vtt")
});
var SceneMapV1Schema = import_v324.z.discriminatedUnion("type", [
  CustomImageSceneMapV1Schema,
  CustomVideoSceneMapV1Schema,
  Dd2VttSceneMapV1Schema
]);

// src/models/sheet.v2.schema.ts
var import_v325 = require("zod/v3");
var SheetV2Schema = import_v325.z.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV1Schema).extend({
  name: import_v325.z.string().nullable().optional(),
  widgetUids: import_v325.z.array(WidgetUidSchema),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/tag.v1.schema.ts
var import_v326 = require("zod/v3");
var TagV1Schema = import_v326.z.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.nullable(),
  useAsFolder: import_v326.z.boolean()
});

// src/models/tag-category.v1.schema.ts
var import_v327 = require("zod/v3");
var TagCategoryV1Schema = import_v327.z.object({ uid: TagCategoryUidSchema }).merge(WithNameV1Schema);

// src/models/variable.v2.schema.ts
var import_v328 = require("zod/v3");
var DataTableRefVariableV2Schema = VariableBaseV1Schema.extend({
  type: import_v328.z.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: import_v328.z.boolean().optional(),
  defaultRowUids: import_v328.z.array(DataTableRowUidSchema).optional()
});
var DataTableLookupVariableV2Schema = VariableBaseV1Schema.extend({
  type: import_v328.z.literal("dataTableLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: import_v328.z.array(DataTableColumnUidSchema).optional(),
  multiAggregator: import_v328.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_v328.z.string().optional()
});
var VariableV2Schema = import_v328.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema
]);

// src/models/widget.v1.schema.ts
var import_v332 = require("zod/v3");

// src/mixins/with-area.v1.schema.ts
var import_v329 = require("zod/v3");
var WithAreaV1Schema = import_v329.z.object({
  area: import_v329.z.object({
    width: import_v329.z.number(),
    height: import_v329.z.number()
  }).nullable().optional()
});

// src/mixins/with-position.v1.schema.ts
var import_v330 = require("zod/v3");
var WithPositionV1Schema = import_v330.z.object({
  position: import_v330.z.object({
    left: import_v330.z.number(),
    top: import_v330.z.number()
  }).nullable().optional()
});

// src/mixins/with-style.v1.schema.ts
var import_v331 = require("zod/v3");
var StyleV1Schema = import_v331.z.object({
  justifyContent: import_v331.z.string().optional(),
  alignItems: import_v331.z.string().optional(),
  flexDirection: import_v331.z.string().optional(),
  lineHeight: import_v331.z.number().optional(),
  fontFamilyId: import_v331.z.string().optional(),
  fontScale: import_v331.z.number().optional(),
  color: import_v331.z.string().optional(),
  paddingTop: import_v331.z.number().optional(),
  paddingRight: import_v331.z.number().optional(),
  paddingBottom: import_v331.z.number().optional(),
  paddingLeft: import_v331.z.number().optional()
}).nullable().optional();
var WithStyleV1Schema = import_v331.z.object({
  style: StyleV1Schema
});

// src/models/widget.v1.schema.ts
var WidgetBaseV1Schema = import_v332.z.object({ uid: WidgetUidSchema }).merge(WithNameV1Schema).merge(WithAreaV1Schema).merge(WithPositionV1Schema).merge(WithStyleV1Schema).extend({
  variableUid: VariableUidSchema.optional()
});
var WidgetEmptyV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("empty")
});
var WidgetBigNumberV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("bigNumber"),
  min: import_v332.z.number().optional(),
  max: import_v332.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: import_v332.z.string().optional()
});
var WidgetPlainTextV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("plainText")
});
var WidgetToggleV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("toggle"),
  toggleIconType: import_v332.z.string().optional()
});
var WidgetBulletListV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("bulletList"),
  listVisibility: import_v332.z.string().optional(),
  listStyleBulletBreakline: import_v332.z.boolean().optional(),
  listStyleBulletType: import_v332.z.string().optional(),
  listStyleBulletGap: import_v332.z.number().optional(),
  listStyleBulletIconGap: import_v332.z.number().optional(),
  listOptionStyle: import_v332.z.string().optional()
});
var WidgetInlineListV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("inlineList"),
  listStyleTextSeparator: import_v332.z.string().optional(),
  listVisibility: import_v332.z.string().optional(),
  listOptionStyle: import_v332.z.string().optional()
});
var WidgetPipsV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("pips"),
  icon: import_v332.z.string().optional(),
  gapX: import_v332.z.number().optional(),
  gapY: import_v332.z.number().optional(),
  max: import_v332.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var BarOrientationV1Schema = import_v332.z.enum(["ltr", "rtl", "ttb", "btt"]);
var WidgetBarV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("bar"),
  min: import_v332.z.number().optional(),
  max: import_v332.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: import_v332.z.string().optional(),
  orientation: BarOrientationV1Schema.optional(),
  barColor: import_v332.z.string().optional(),
  bgColor: import_v332.z.string().optional(),
  showValue: import_v332.z.boolean().optional()
});
var WidgetV1Schema = import_v332.z.discriminatedUnion("type", [
  WidgetEmptyV1Schema,
  WidgetBigNumberV1Schema,
  WidgetPlainTextV1Schema,
  WidgetToggleV1Schema,
  WidgetBulletListV1Schema,
  WidgetInlineListV1Schema,
  WidgetPipsV1Schema,
  WidgetBarV1Schema
]);

// src/schemas/bypp.v3.schema.ts
var CcLicenseV3Schema = import_v333.z.enum([
  "CC0",
  "CC-BY",
  "CC-BY-SA",
  "CC-BY-NC",
  "CC-BY-NC-SA",
  "CC-BY-ND",
  "CC-BY-NC-ND",
  "ARR"
]);
var AttributionV3Schema = import_v333.z.object({
  authorName: import_v333.z.string().min(1),
  authorUrl: import_v333.z.string().url().optional(),
  sourceUrl: import_v333.z.string().url().optional()
});
var ParentAttributionV3Schema = import_v333.z.object({
  artifactName: import_v333.z.string().min(1),
  authorName: import_v333.z.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: import_v333.z.string().url().optional()
});
var BeyondPaperV3Schema = import_v333.z.object({
  // Format metadata
  version: import_v333.z.literal(3),
  format: import_v333.z.literal("bypp"),
  // Bundle metadata
  name: import_v333.z.string(),
  exportedAt: import_v333.z.string(),
  bundleVersion: import_v333.z.string(),
  // Licensing & attribution (new in v3)
  license: CcLicenseV3Schema,
  licenseVersion: import_v333.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV3Schema.optional(),
  creatorLinks: import_v333.z.array(import_v333.z.string().url()).optional(),
  // Content
  dialects: import_v333.z.array(DialectV1Schema),
  entities: import_v333.z.array(EntityV1Schema),
  pages: import_v333.z.array(PageV1Schema),
  chunks: import_v333.z.array(ChunkV1Schema),
  datasets: import_v333.z.array(DatasetV1Schema),
  variables: import_v333.z.array(VariableV2Schema),
  widgets: import_v333.z.array(WidgetV1Schema),
  sheets: import_v333.z.array(SheetV2Schema),
  dataTables: import_v333.z.array(DataTableV2Schema),
  randomTables: import_v333.z.array(RandomTableV1Schema),
  tags: import_v333.z.array(TagV1Schema),
  tagCategories: import_v333.z.array(TagCategoryV1Schema),
  scenes: import_v333.z.array(SceneV1Schema),
  sceneMaps: import_v333.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_v333.z.array(SceneBackgroundV1Schema),
  assets: import_v333.z.array(AssetV1Schema)
});

// src/models/artist.v33.schema.ts
var ArtistV33Schema = import_v334.z.object({
  uid: ArtistUidSchema,
  name: import_v334.z.string().min(1),
  url: import_v334.z.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});

// src/models/asset.v4.schema.ts
var import_v342 = require("zod/v3");

// src/mixins/with-artist-credit.v1.schema.ts
var import_v335 = require("zod/v3");
var ArtistCreditV1Schema = import_v335.z.object({
  artistUid: ArtistUidSchema,
  license: CcLicenseV3Schema.optional()
});
var WithArtistCreditV1Schema = import_v335.z.object({
  artistCredit: ArtistCreditV1Schema.optional()
});

// src/models/asset.v3.schema.ts
var import_v341 = require("zod/v3");

// src/mixins/with-credit.v1.schema.ts
var import_v336 = require("zod/v3");
var CreditV1Schema = import_v336.z.object({
  name: import_v336.z.string().min(1),
  url: import_v336.z.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});
var WithCreditV1Schema = import_v336.z.object({
  credit: CreditV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var import_v340 = require("zod/v3");

// src/mixins/with-audio-urls.v2.schema.ts
var import_v337 = require("zod/v3");
var KNOWN_AUDIO_EXTS = [
  "mp3",
  "ogg",
  "wav",
  "flac",
  "aac",
  "opus",
  "webm",
  "m4a"
];
var WithAudioUrlsV2Schema = import_v337.z.object({
  audioUrl: import_v337.z.string().url().optional(),
  audioDurationSeconds: import_v337.z.number().optional(),
  audioExt: import_v337.z.string().optional()
});

// src/mixins/with-images-urls.v2.schema.ts
var import_v338 = require("zod/v3");
var WithImagesUrlsV2Schema = import_v338.z.object({
  originalUrl: import_v338.z.string().url().optional(),
  thumbnailUrl: import_v338.z.string().url().optional(),
  squareUrl: import_v338.z.string().url().optional(),
  closeupUrl: import_v338.z.string().url().optional()
});

// src/mixins/with-video-urls.v2.schema.ts
var import_v339 = require("zod/v3");
var WithVideoUrlsV2Schema = import_v339.z.object({
  videoUrl: import_v339.z.string().url().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var KNOWN_EXTERNAL_AUDIO_PROVIDERS = [
  "youtube",
  "soundcloud",
  "vimeo",
  "bandcamp",
  "spotify"
];
var AssetBaseV2Schema = import_v340.z.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV2Schema = AssetBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: import_v340.z.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV2Schema = AssetBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_v340.z.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV2Schema = AssetBaseV2Schema.merge(
  WithAudioUrlsV2Schema
).extend({
  type: import_v340.z.literal("audio")
});
var AudioExternalAssetV2Schema = AssetBaseV2Schema.extend({
  type: import_v340.z.literal("audio-external"),
  provider: import_v340.z.string(),
  externalId: import_v340.z.string(),
  thumbnailUrl: import_v340.z.string().url().optional(),
  durationSeconds: import_v340.z.number().optional()
});
var EntityAssetV2Schema = AssetBaseV2Schema.extend({
  type: import_v340.z.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV2Schema = import_v340.z.discriminatedUnion("type", [
  ImageAssetV2Schema,
  VideoAssetV2Schema,
  AudioAssetV2Schema,
  AudioExternalAssetV2Schema,
  EntityAssetV2Schema
]);

// src/models/asset.v3.schema.ts
var AssetBaseV3Schema = AssetBaseV2Schema.merge(WithCreditV1Schema);
var ImageAssetV3Schema = ImageAssetV2Schema.merge(WithCreditV1Schema);
var VideoAssetV3Schema = VideoAssetV2Schema.merge(WithCreditV1Schema);
var AudioAssetV3Schema = AudioAssetV2Schema.merge(WithCreditV1Schema);
var AudioExternalAssetV3Schema = AudioExternalAssetV2Schema.merge(
  WithCreditV1Schema
);
var EntityAssetV3Schema = EntityAssetV2Schema.merge(WithCreditV1Schema);
var AssetV3Schema = import_v341.z.discriminatedUnion("type", [
  ImageAssetV3Schema,
  VideoAssetV3Schema,
  AudioAssetV3Schema,
  AudioExternalAssetV3Schema,
  EntityAssetV3Schema
]);

// src/models/asset.v4.schema.ts
var NO_CREDIT = { credit: true };
var AssetBaseV4Schema = AssetBaseV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var ImageAssetV4Schema = ImageAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var VideoAssetV4Schema = VideoAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var AudioAssetV4Schema = AudioAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var AudioExternalAssetV4Schema = AudioExternalAssetV3Schema.omit(
  NO_CREDIT
).merge(WithArtistCreditV1Schema);
var EntityAssetV4Schema = EntityAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var AssetV4Schema = import_v342.z.discriminatedUnion("type", [
  ImageAssetV4Schema,
  VideoAssetV4Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema,
  EntityAssetV4Schema
]);

// src/models/bundle-credit.v29.schema.ts
var import_v343 = require("zod/v3");
var BundleCreditV29Schema = CreditV1Schema.extend({
  role: import_v343.z.string().min(1).optional()
});

// src/mixins/with-images-urls.v3.schema.ts
var WithImagesUrlsV3Schema = WithImagesUrlsV2Schema.extend({
  dimensions: ImageDimensionsV1Schema.optional()
});

// src/models/bundle-image.v15.schema.ts
var BundleImageV15Schema = WithImagesUrlsV3Schema.merge(
  WithArtistCreditV1Schema
);

// src/models/chunk.v49.schema.ts
var import_v366 = require("zod/v3");

// src/models/action-outcome.v45.schema.ts
var import_v361 = require("zod/v3");

// src/models/variable.v10.schema.ts
var import_v350 = require("zod/v3");

// src/models/variable.v8.schema.ts
var import_v348 = require("zod/v3");

// src/mixins/with-icon.v1.schema.ts
var import_v344 = require("zod/v3");
var WithIconV1Schema = import_v344.z.object({
  icon: import_v344.z.string().optional()
});

// src/models/variable.v5.schema.ts
var import_v345 = require("zod/v3");
var ImageVariableV5Schema = VariableBaseV1Schema.extend({
  type: import_v345.z.literal("image")
});
var VariableV5Schema = import_v345.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  ImageVariableV5Schema
]);

// src/models/variable.v6.schema.ts
var import_v346 = require("zod/v3");
var DataTableDirectLookupVariableV6Schema = VariableBaseV1Schema.extend(
  {
    type: import_v346.z.literal("dataTableDirectLookup"),
    dataTableUid: DataTableUidSchema.optional(),
    columnUid: DataTableColumnUidSchema.optional(),
    rowUids: import_v346.z.array(DataTableRowUidSchema).optional(),
    chainedLabelColumnUids: import_v346.z.array(DataTableColumnUidSchema).optional(),
    multiAggregator: import_v346.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
    multiSeparator: import_v346.z.string().optional()
  }
);
var VariableV6Schema = import_v346.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  ImageVariableV5Schema,
  DataTableDirectLookupVariableV6Schema
]);

// src/models/variable.v7.schema.ts
var import_v347 = require("zod/v3");
var NumberVariableV2Schema = NumberVariableV1Schema.extend({
  min: import_v347.z.number().optional(),
  max: import_v347.z.number().optional(),
  step: import_v347.z.number().optional()
});
var VariableV7Schema = import_v347.z.discriminatedUnion("type", [
  NumberVariableV2Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  ImageVariableV5Schema,
  DataTableDirectLookupVariableV6Schema
]);

// src/models/variable.v8.schema.ts
var VariableBaseV8Schema = VariableBaseV1Schema.merge(WithIconV1Schema);
var NumberVariableV8Schema = NumberVariableV2Schema.merge(WithIconV1Schema);
var TextVariableV8Schema = TextVariableV1Schema.merge(WithIconV1Schema);
var BooleanVariableV8Schema = BooleanVariableV1Schema.merge(WithIconV1Schema);
var ChoiceVariableV8Schema = ChoiceVariableV1Schema.merge(WithIconV1Schema);
var FormulaVariableV8Schema = FormulaVariableV1Schema.merge(WithIconV1Schema);
var RollVariableV8Schema = RollVariableV1Schema.merge(WithIconV1Schema);
var DataTableRefVariableV8Schema = DataTableRefVariableV2Schema.merge(WithIconV1Schema);
var DataTableLookupVariableV8Schema = DataTableLookupVariableV2Schema.merge(WithIconV1Schema);
var ImageVariableV8Schema = ImageVariableV5Schema.merge(WithIconV1Schema);
var DataTableDirectLookupVariableV8Schema = DataTableDirectLookupVariableV6Schema.merge(WithIconV1Schema);
var VariableV8Schema = import_v348.z.discriminatedUnion("type", [
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV8Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  ImageVariableV8Schema,
  DataTableDirectLookupVariableV8Schema
]);

// src/models/variable.v9.schema.ts
var import_v349 = require("zod/v3");
var EntityRefVariableV9Schema = VariableBaseV8Schema.extend({
  type: import_v349.z.literal("entityRef"),
  sourceVariableUid: VariableUidSchema.optional(),
  targetsTypes: import_v349.z.array(import_v349.z.string()).optional(),
  targetsTags: import_v349.z.array(TagUidSchema).optional(),
  targetTagsGroup: import_v349.z.enum(["every", "some"]).optional(),
  max: import_v349.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var EntityLookupVariableV9Schema = VariableBaseV8Schema.extend({
  type: import_v349.z.literal("entityLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  keyVariableUid: VariableUidSchema.optional(),
  labelVariableUid: VariableUidSchema.optional(),
  multiAggregator: import_v349.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_v349.z.string().optional()
});
var VariableV9Schema = import_v349.z.discriminatedUnion("type", [
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV8Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  ImageVariableV8Schema,
  DataTableDirectLookupVariableV8Schema,
  EntityRefVariableV9Schema,
  EntityLookupVariableV9Schema
]);

// src/models/variable.v10.schema.ts
var VariableUpdateV26Schema = import_v350.z.object({
  variableUid: VariableUidSchema,
  formula: import_v350.z.string()
});
var ActionRollV26Schema = import_v350.z.object({
  key: import_v350.z.string(),
  label: import_v350.z.string(),
  diceFormula: import_v350.z.string()
});
var ActionSectionsV26Schema = import_v350.z.object({
  rolls: import_v350.z.array(ActionRollV26Schema).optional(),
  updates: import_v350.z.array(VariableUpdateV26Schema).optional(),
  log: import_v350.z.string().optional()
});
var RollVariableV10Schema = RollVariableV8Schema.merge(
  ActionSectionsV26Schema
);
var VariableV10Schema = import_v350.z.discriminatedUnion("type", [
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV10Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  ImageVariableV8Schema,
  DataTableDirectLookupVariableV8Schema,
  EntityRefVariableV9Schema,
  EntityLookupVariableV9Schema
]);

// src/models/variable.v18.schema.ts
var import_v360 = require("zod/v3");

// src/models/entity-mode.v35.schema.ts
var import_v352 = require("zod/v3");

// src/models/entity-mode.v31.schema.ts
var import_v351 = require("zod/v3");
var EntityModeV31Schema = import_v351.z.object({
  uid: EntityModeUidSchema,
  label: TranslatableTextV2Schema,
  icon: import_v351.z.string().optional(),
  arrival: import_v351.z.enum(["off", "on"]),
  locked: import_v351.z.literal(true).optional(),
  gameDisplay: import_v351.z.object({ color: import_v351.z.string() }).optional(),
  updates: import_v351.z.array(VariableUpdateV26Schema).default([])
});
var StackOrderEntryV31Schema = import_v351.z.object({
  spawnUid: EntitySpawnUidSchema,
  modeUid: EntityModeUidSchema
});

// src/models/entity-mode.v35.schema.ts
var ListOptionV35Schema = import_v352.z.union([
  VariableChoiceUidSchema,
  DataTableRowUidSchema
]);
var ModeListUpdateV35Schema = import_v352.z.discriminatedUnion("kind", [
  import_v352.z.object({
    kind: import_v352.z.literal("add"),
    variableUid: VariableUidSchema,
    options: import_v352.z.array(ListOptionV35Schema)
  }),
  import_v352.z.object({
    kind: import_v352.z.literal("remove"),
    variableUid: VariableUidSchema,
    options: import_v352.z.array(ListOptionV35Schema)
  }),
  import_v352.z.object({
    kind: import_v352.z.literal("choose"),
    key: import_v352.z.string(),
    variableUid: VariableUidSchema,
    count: import_v352.z.number().int().positive(),
    options: import_v352.z.array(ListOptionV35Schema)
  })
]);
var EntityModeV35Schema = EntityModeV31Schema.extend({
  lists: import_v352.z.array(ModeListUpdateV35Schema).optional()
});

// src/models/variable.v16.schema.ts
var import_v358 = require("zod/v3");

// src/models/variable.v11.schema.ts
var import_v353 = require("zod/v3");
var VariableLabelV27Schema = import_v353.z.object({
  label: TranslatableTextV2Schema.optional()
});
var ChoiceOptionV27Schema = ChoiceOptionV1Schema.extend({
  label: TranslatableTextV2Schema
});
var NumberVariableV11Schema = NumberVariableV8Schema.merge(
  VariableLabelV27Schema
);
var TextVariableV11Schema = TextVariableV8Schema.merge(
  VariableLabelV27Schema
);
var BooleanVariableV11Schema = BooleanVariableV8Schema.merge(
  VariableLabelV27Schema
);
var ChoiceVariableV11Schema = ChoiceVariableV8Schema.merge(
  VariableLabelV27Schema
).extend({
  options: import_v353.z.array(ChoiceOptionV27Schema).optional()
});
var FormulaVariableV11Schema = FormulaVariableV8Schema.merge(
  VariableLabelV27Schema
);
var RollVariableV11Schema = RollVariableV10Schema.merge(
  VariableLabelV27Schema
);
var DataTableRefVariableV11Schema = DataTableRefVariableV8Schema.merge(
  VariableLabelV27Schema
);
var DataTableLookupVariableV11Schema = DataTableLookupVariableV8Schema.merge(VariableLabelV27Schema);
var ImageVariableV11Schema = ImageVariableV8Schema.merge(
  VariableLabelV27Schema
);
var DataTableDirectLookupVariableV11Schema = DataTableDirectLookupVariableV8Schema.merge(VariableLabelV27Schema);
var EntityRefVariableV11Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
);
var EntityLookupVariableV11Schema = EntityLookupVariableV9Schema.merge(
  VariableLabelV27Schema
);
var VariableV11Schema = import_v353.z.discriminatedUnion("type", [
  NumberVariableV11Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV11Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema
]);

// src/models/variable.v14.schema.ts
var import_v356 = require("zod/v3");

// src/models/variable.v12.schema.ts
var import_v354 = require("zod/v3");
var EntitySpawnRefVariableV12Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
).extend({
  type: import_v354.z.literal("entitySpawnRef")
});
var VariableV12Schema = import_v354.z.discriminatedUnion("type", [
  NumberVariableV11Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV11Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV12Schema
]);

// src/models/variable.v13.schema.ts
var import_v355 = require("zod/v3");
var NumberVariableV13Schema = NumberVariableV11Schema.extend({
  maxVariable: VariableUidSchema.nullable().optional()
});
var VariableV13Schema = import_v355.z.discriminatedUnion("type", [
  NumberVariableV13Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV11Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV12Schema
]);

// src/models/variable.v14.schema.ts
var GameDisplayShapeV14Schema = import_v356.z.object({
  kind: import_v356.z.string(),
  visibility: import_v356.z.string()
});
var GameDisplayPortraitV14Schema = import_v356.z.object({
  kind: import_v356.z.string(),
  place: import_v356.z.string()
});
var NumberGameDisplayV14Schema = import_v356.z.object({
  color: import_v356.z.string(),
  icon: import_v356.z.string().optional(),
  audience: import_v356.z.string().optional(),
  pipsIcon: import_v356.z.string().optional(),
  strip: GameDisplayShapeV14Schema.optional(),
  token: GameDisplayShapeV14Schema.optional(),
  portrait: GameDisplayPortraitV14Schema.optional()
});
var FormulaGameDisplayV14Schema = NumberGameDisplayV14Schema.extend({
  max: import_v356.z.number().optional(),
  maxVariable: VariableUidSchema.optional()
});
var SpawnRefGameDisplayV14Schema = import_v356.z.object({
  places: import_v356.z.object({
    strip: import_v356.z.string().optional(),
    token: import_v356.z.string().optional(),
    portrait: import_v356.z.boolean().optional()
  }).optional(),
  audience: import_v356.z.string().optional()
});
var NumberVariableV14Schema = NumberVariableV13Schema.extend({
  gameDisplay: NumberGameDisplayV14Schema.optional()
});
var FormulaVariableV14Schema = FormulaVariableV11Schema.extend({
  gameDisplay: FormulaGameDisplayV14Schema.optional()
});
var EntitySpawnRefVariableV14Schema = EntitySpawnRefVariableV12Schema.extend({
  gameDisplay: SpawnRefGameDisplayV14Schema.optional()
});
var VariableV14Schema = import_v356.z.discriminatedUnion("type", [
  NumberVariableV14Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV14Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV14Schema
]);

// src/models/variable.v15.schema.ts
var import_v357 = require("zod/v3");
var NumberVariableV15Schema = NumberVariableV14Schema.extend({
  refresh: import_v357.z.string().optional()
});
var VariableV15Schema = import_v357.z.discriminatedUnion("type", [
  NumberVariableV15Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV14Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV14Schema
]);

// src/models/variable.v16.schema.ts
var CategoryByDatasetV16Schema = import_v358.z.record(
  import_v358.z.string(),
  DatasetCategoryUidSchema
);
var ranked = { categoryByDataset: CategoryByDatasetV16Schema.optional() };
var NumberVariableV16Schema = NumberVariableV15Schema.omit({
  icon: true
}).extend(ranked);
var TextVariableV16Schema = TextVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var BooleanVariableV16Schema = BooleanVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var ChoiceVariableV16Schema = ChoiceVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var FormulaVariableV16Schema = FormulaVariableV14Schema.omit({
  icon: true
}).extend(ranked);
var RollVariableV16Schema = RollVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var DataTableRefVariableV16Schema = DataTableRefVariableV11Schema.omit({ icon: true }).extend(ranked);
var DataTableLookupVariableV16Schema = DataTableLookupVariableV11Schema.omit({ icon: true }).extend(ranked);
var ImageVariableV16Schema = ImageVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var DataTableDirectLookupVariableV16Schema = DataTableDirectLookupVariableV11Schema.omit({ icon: true }).extend(ranked);
var EntityRefVariableV16Schema = EntityRefVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var EntityLookupVariableV16Schema = EntityLookupVariableV11Schema.omit(
  { icon: true }
).extend(ranked);
var EntitySpawnRefVariableV16Schema = EntitySpawnRefVariableV14Schema.omit({ icon: true }).extend(ranked);
var VariableV16Schema = import_v358.z.discriminatedUnion("type", [
  NumberVariableV16Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV16Schema,
  RollVariableV16Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v17.schema.ts
var import_v359 = require("zod/v3");
var NumberVariableV17Schema = NumberVariableV16Schema.omit({
  gameDisplay: true
});
var FormulaVariableV17Schema = FormulaVariableV16Schema.omit({
  gameDisplay: true
});
var VariableV17Schema = import_v359.z.discriminatedUnion("type", [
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
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v18.schema.ts
var ActionListLineV42Schema = import_v360.z.object({
  kind: import_v360.z.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  options: import_v360.z.array(ListOptionV35Schema)
});
var ActionEntityListLineV42Schema = import_v360.z.object({
  kind: import_v360.z.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  entityUids: import_v360.z.array(EntityUidSchema)
});
var ActionSectionsV42Schema = ActionSectionsV26Schema.extend({
  lists: import_v360.z.array(ActionListLineV42Schema).optional(),
  entityLists: import_v360.z.array(ActionEntityListLineV42Schema).optional()
});
var RollVariableV18Schema = RollVariableV16Schema.extend({
  lists: import_v360.z.array(ActionListLineV42Schema).optional(),
  entityLists: import_v360.z.array(ActionEntityListLineV42Schema).optional()
});
var VariableV18Schema = import_v360.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV18Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/action-outcome.v45.schema.ts
var ActionRequirementComparatorV45Schema = import_v361.z.enum([
  "eq",
  "ne",
  "lt",
  "le",
  "gt",
  "ge",
  "contains"
]);
var ActionRequirementV45Schema = import_v361.z.object({
  left: import_v361.z.string(),
  comparator: ActionRequirementComparatorV45Schema,
  right: import_v361.z.string(),
  hidden: import_v361.z.boolean().optional()
});
var ActionOutcomeKindV45Schema = import_v361.z.enum([
  "requirements",
  "otherwise",
  "always"
]);
var ActionZoneV45Schema = import_v361.z.lazy(
  () => import_v361.z.object({
    roll: ActionRollV26Schema.optional(),
    updates: import_v361.z.array(VariableUpdateV26Schema).optional(),
    lists: import_v361.z.array(ActionListLineV42Schema).optional(),
    entityLists: import_v361.z.array(ActionEntityListLineV42Schema).optional(),
    log: import_v361.z.string().optional(),
    outcomes: import_v361.z.array(ActionOutcomeV45Schema).optional()
  })
);
var ActionOutcomeV45Schema = import_v361.z.lazy(
  () => import_v361.z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: import_v361.z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV45Schema
  })
);
var withActionZoneV45 = { zone: ActionZoneV45Schema.optional() };

// src/models/chunk.v2.schema.ts
var import_v362 = require("zod/v3");
var ChunkBaseV2Schema = import_v362.z.object({
  uid: ChunkUidSchema,
  name: import_v362.z.string().optional(),
  blockStyle: ChunkBlockStyleV1Schema.optional(),
  headingLevel: ChunkHeadingLevelV1Schema.optional(),
  headingMode: ChunkHeadingModeV1Schema.optional()
});
var ChunkTextV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("text"),
  content: import_v362.z.string(),
  mentionedEntitiesUids: import_v362.z.array(EntityUidSchema).optional()
});
var ChunkTextProxyV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("gallery"),
  assetUids: import_v362.z.array(AssetUidSchema).default([])
});
var ChunkRandomV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: import_v362.z.boolean().optional()
});
var ChunkV2Schema = import_v362.z.discriminatedUnion("type", [
  ChunkTextV2Schema,
  ChunkTextProxyV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v11.schema.ts
var import_v363 = require("zod/v3");
var ChunkTextV11Schema = ChunkBaseV2Schema.extend({
  type: import_v363.z.literal("text"),
  content: import_v363.z.string(),
  mentionedEntitiesUids: import_v363.z.array(EntityUidSchema).optional(),
  wrappedInEntityUid: EntityUidSchema.optional()
});
var ChunkV11Schema = import_v363.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v12.schema.ts
var import_v364 = require("zod/v3");
var ChunkMarkdownV12Schema = ChunkBaseV2Schema.extend({
  type: import_v364.z.literal("markdown"),
  content: import_v364.z.string()
});
var ChunkV12Schema = import_v364.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema
]);

// src/models/chunk.v46.schema.ts
var import_v365 = require("zod/v3");
var DataTableConditionV46Schema = import_v365.z.object({
  columnUid: DataTableColumnUidSchema,
  values: import_v365.z.array(
    import_v365.z.union([import_v365.z.boolean(), VariableChoiceUidSchema, DataTableRowUidSchema])
  )
});
var ChunkDataTableV46Schema = ChunkBaseV2Schema.extend({
  type: import_v365.z.literal("dataTable"),
  /** In this document, or in a bundle its `requires` names. */
  dataTableUid: DataTableUidSchema,
  /**
   * The columns to show; absent: every one. They show in the TABLE's order,
   * not this list's. A column the table no longer has is skipped; when none
   * is left, a reader shows an empty block, never the whole table.
   */
  columnUids: import_v365.z.array(DataTableColumnUidSchema).optional(),
  /** Every line must hold, for a row to show. Absent or empty: every row. */
  onlyRows: import_v365.z.array(DataTableConditionV46Schema).optional()
});
var ChunkV46Schema = import_v365.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV46Schema
]);

// src/models/chunk.v49.schema.ts
var DataTableComparatorV49Schema = ActionRequirementComparatorV45Schema.exclude(["contains"]);
var DataTableNumberConditionV49Schema = import_v366.z.object({
  columnUid: DataTableColumnUidSchema,
  comparator: DataTableComparatorV49Schema,
  value: import_v366.z.number()
});
var DataTableConditionV49Schema = import_v366.z.union([
  DataTableNumberConditionV49Schema.strict(),
  DataTableConditionV46Schema.strict()
]);
var ChunkDataTableV49Schema = ChunkDataTableV46Schema.extend({
  /**
   * Every line must hold, for a row to show; two on the same column make a
   * range, from 10 to 50. Absent or empty: every row.
   */
  onlyRows: import_v366.z.array(DataTableConditionV49Schema).optional()
});
var ChunkV49Schema = import_v366.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV49Schema
]);

// src/models/data-table.v4.schema.ts
var import_v368 = require("zod/v3");

// src/models/data-table.v3.schema.ts
var import_v367 = require("zod/v3");
var DataTableRowV3Schema = import_v367.z.object({
  uid: DataTableRowUidSchema,
  data: import_v367.z.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV3Schema = import_v367.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_v367.z.string().optional(),
  weight: import_v367.z.number().optional(),
  adminOnly: import_v367.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_v367.z.array(DataTableColumnV2Schema).default([]),
  rows: import_v367.z.array(DataTableRowV3Schema).default([])
});

// src/models/data-table.v4.schema.ts
var DataTableColumnChoiceV4Schema = DataTableColumnChoiceV2Schema.extend({
  options: import_v368.z.array(ChoiceOptionV27Schema).optional()
});
var DataTableColumnV4Schema = import_v368.z.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableV4Schema = import_v368.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_v368.z.string().optional(),
  weight: import_v368.z.number().optional(),
  adminOnly: import_v368.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_v368.z.array(DataTableColumnV4Schema).default([]),
  rows: import_v368.z.array(DataTableRowV3Schema).default([])
});

// src/models/attributes-set.v40.schema.ts
var import_v374 = require("zod/v3");

// src/models/dataset.v2.schema.ts
var import_v369 = require("zod/v3");
var DatasetTargetV2Schema = import_v369.z.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV2Schema = import_v369.z.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: import_v369.z.number().optional(),
  targets: import_v369.z.array(DatasetTargetV2Schema).default([]),
  targetTagsGroup: import_v369.z.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dataset.v6.schema.ts
var import_v373 = require("zod/v3");

// src/models/dataset.v5.schema.ts
var import_v372 = require("zod/v3");

// src/models/dataset.v4.schema.ts
var import_v371 = require("zod/v3");

// src/models/dataset.v3.schema.ts
var import_v370 = require("zod/v3");
var DatasetV3Schema = DatasetV2Schema.extend({
  targetsSubtypes: import_v370.z.array(EntitySubtypeUidSchema).default([])
});

// src/models/dataset.v4.schema.ts
var DatasetV4Schema = DatasetV3Schema.merge(WithIconV1Schema).extend({
  adminOnly: import_v371.z.boolean().optional()
});

// src/models/dataset.v5.schema.ts
var DatasetV5Schema = DatasetV4Schema.extend({
  laneWidgetUids: import_v372.z.array(WidgetUidSchema).optional()
});

// src/models/dataset.v6.schema.ts
var DatasetConditionV6Schema = import_v373.z.object({
  variableUid: VariableUidSchema,
  values: import_v373.z.array(
    import_v373.z.union([VariableChoiceUidSchema, DataTableRowUidSchema, EntityUidSchema])
  )
});
var DatasetV6Schema = DatasetV5Schema.extend({
  onlyIf: import_v373.z.array(DatasetConditionV6Schema).optional()
});

// src/models/attributes-set.v40.schema.ts
var AttributesSetLaneV40Schema = import_v374.z.object({
  uid: AttributesSetLaneUidSchema,
  weight: import_v374.z.number()
});
var AttributesSetV40Schema = import_v374.z.object({
  uid: AttributesSetUidSchema,
  name: import_v374.z.string(),
  targets: import_v374.z.array(DatasetTargetV2Schema).default([]),
  targetsSubtypes: import_v374.z.array(EntitySubtypeUidSchema).default([]),
  targetTagsGroup: import_v374.z.enum(["every", "some"]).optional(),
  onlyIf: import_v374.z.array(DatasetConditionV6Schema).optional(),
  lanes: import_v374.z.array(AttributesSetLaneV40Schema).default([]),
  widgetUids: import_v374.z.array(WidgetUidSchema).default([])
});

// src/models/dataset.v9.schema.ts
var import_v376 = require("zod/v3");

// src/models/dataset.v7.schema.ts
var import_v375 = require("zod/v3");
var DatasetCategoryV7Schema = import_v375.z.object({
  uid: DatasetCategoryUidSchema,
  name: import_v375.z.string(),
  icon: import_v375.z.string()
});
var DatasetV7Schema = DatasetV6Schema.extend({
  categories: import_v375.z.array(DatasetCategoryV7Schema).optional()
});

// src/models/dataset.v8.schema.ts
var DatasetV8Schema = DatasetV7Schema.omit({ laneWidgetUids: true });

// src/models/dataset.v9.schema.ts
var DatasetV9Schema = DatasetV8Schema.extend({
  variablesOrder: import_v376.z.array(VariableUidSchema).default([])
});

// src/models/dialect.v3.schema.ts
var import_v377 = require("zod/v3");
var DialectV3Schema = import_v377.z.object({
  uid: DialectUidSchema,
  name: import_v377.z.string(),
  fontFamily: import_v377.z.string().optional(),
  order: import_v377.z.number().optional(),
  spokenByEntitiesUids: import_v377.z.array(EntityUidSchema).default([])
});

// src/models/entity.v19.schema.ts
var import_v3104 = require("zod/v3");

// src/models/action-outcome.v51.schema.ts
var import_v379 = require("zod/v3");

// src/models/action-outcome.v48.schema.ts
var import_v378 = require("zod/v3");
var ActionTableV48Schema = import_v378.z.object({
  key: import_v378.z.string(),
  label: import_v378.z.string(),
  randomTableUid: RandomTableUidSchema
});
var ActionZoneV48Schema = import_v378.z.lazy(
  () => import_v378.z.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: import_v378.z.array(VariableUpdateV26Schema).optional(),
    lists: import_v378.z.array(ActionListLineV42Schema).optional(),
    entityLists: import_v378.z.array(ActionEntityListLineV42Schema).optional(),
    log: import_v378.z.string().optional(),
    outcomes: import_v378.z.array(ActionOutcomeV48Schema).optional()
  })
);
var ActionOutcomeV48Schema = import_v378.z.lazy(
  () => import_v378.z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: import_v378.z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV48Schema
  })
);
var withActionZoneV48 = { zone: ActionZoneV48Schema.optional() };

// src/models/action-outcome.v51.schema.ts
var ActionEntityListLineV51Schema = ActionEntityListLineV42Schema.extend({ quantity: import_v379.z.string().optional() });
var ActionZoneV51Schema = import_v379.z.lazy(
  () => import_v379.z.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: import_v379.z.array(VariableUpdateV26Schema).optional(),
    lists: import_v379.z.array(ActionListLineV42Schema).optional(),
    entityLists: import_v379.z.array(ActionEntityListLineV51Schema).optional(),
    log: import_v379.z.string().optional(),
    outcomes: import_v379.z.array(ActionOutcomeV51Schema).optional()
  })
);
var ActionOutcomeV51Schema = import_v379.z.lazy(
  () => import_v379.z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: import_v379.z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV51Schema
  })
);
var withEntityQuantityV51 = {
  entityLists: import_v379.z.array(ActionEntityListLineV51Schema).optional(),
  zone: ActionZoneV51Schema.optional()
};

// src/models/entity-action.v5.schema.ts
var import_v384 = require("zod/v3");

// src/models/action-prompt.v44.schema.ts
var import_v380 = require("zod/v3");
var ActionPromptOptionKeyV44Schema = import_v380.z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
var ActionPromptOptionV44Schema = import_v380.z.object({
  key: ActionPromptOptionKeyV44Schema,
  label: import_v380.z.string()
});
var base = { key: import_v380.z.string().min(1), label: import_v380.z.string() };
var ActionPromptV44Schema = import_v380.z.discriminatedUnion("kind", [
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("number"),
    defaultNumber: import_v380.z.number().optional()
  }),
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("boolean"),
    defaultBoolean: import_v380.z.boolean().optional()
  }),
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("text"),
    defaultValue: import_v380.z.string().optional()
  }),
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("choice"),
    options: import_v380.z.array(ActionPromptOptionV44Schema)
  })
]);

// src/models/entity-action.v4.schema.ts
var import_v383 = require("zod/v3");

// src/models/entity-action.v3.schema.ts
var import_v382 = require("zod/v3");

// src/models/entity-action.v2.schema.ts
var import_v381 = require("zod/v3");
var EntityActionV2Schema = import_v381.z.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: import_v381.z.number().nullable().optional(),
  type: import_v381.z.literal("roll"),
  diceFormula: import_v381.z.string().optional()
}).merge(ActionSectionsV26Schema);

// src/models/entity-action.v3.schema.ts
var EntityActionV3Schema = EntityActionV2Schema.extend({
  type: import_v382.z.literal("roll").optional()
});

// src/models/entity-action.v4.schema.ts
var EntityActionV4Schema = EntityActionV3Schema.extend({
  lists: import_v383.z.array(ActionListLineV42Schema).optional(),
  entityLists: import_v383.z.array(ActionEntityListLineV42Schema).optional()
});

// src/models/entity-action.v5.schema.ts
var EntityActionV5Schema = EntityActionV4Schema.extend({
  prompts: import_v384.z.array(ActionPromptV44Schema).optional()
});

// src/models/entity-action.v6.schema.ts
var EntityActionV6Schema = EntityActionV5Schema.extend(withActionZoneV45);

// src/models/entity-action.v7.schema.ts
var EntityActionV7Schema = EntityActionV6Schema.extend(withActionZoneV48);

// src/models/entity-action.v8.schema.ts
var EntityActionV8Schema = EntityActionV7Schema.extend(
  withEntityQuantityV51
);

// src/models/entity.v18.schema.ts
var import_v3103 = require("zod/v3");

// src/models/entity.v17.schema.ts
var import_v3102 = require("zod/v3");

// src/models/entity.v16.schema.ts
var import_v3100 = require("zod/v3");

// src/models/entity.v13.schema.ts
var import_v398 = require("zod/v3");

// src/models/entity.v11.schema.ts
var import_v396 = require("zod/v3");

// src/mixins/with-scenes.v2.schema.ts
var import_v385 = require("zod/v3");
var WithScenesV2Schema = import_v385.z.object({
  scenesUids: import_v385.z.array(SceneUidSchema).default([])
});

// src/models/entity.v10.schema.ts
var import_v395 = require("zod/v3");

// src/models/entity.v9.schema.ts
var import_v394 = require("zod/v3");

// src/models/entity.v8.schema.ts
var import_v393 = require("zod/v3");

// src/models/entity-shortcut.v31.schema.ts
var import_v386 = require("zod/v3");
var ShortcutActionFromV31Schema = import_v386.z.discriminatedUnion("kind", [
  import_v386.z.object({ kind: import_v386.z.literal("subject") }),
  import_v386.z.object({ kind: import_v386.z.literal("linked"), entityUid: EntityUidSchema }),
  import_v386.z.object({ kind: import_v386.z.literal("held"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutV31Schema = import_v386.z.discriminatedUnion("kind", [
  import_v386.z.object({
    kind: import_v386.z.literal("action"),
    actionKey: import_v386.z.string(),
    from: ShortcutActionFromV31Schema
  }),
  import_v386.z.object({ kind: import_v386.z.literal("item"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutRowV31Schema = import_v386.z.object({
  slots: import_v386.z.array(EntityShortcutV31Schema.nullable())
});

// src/models/entity.v7.schema.ts
var import_v392 = require("zod/v3");

// src/models/entity.v6.schema.ts
var import_v391 = require("zod/v3");

// src/models/entity.v4.schema.ts
var import_v390 = require("zod/v3");

// src/models/entity.v3.schema.ts
var import_v389 = require("zod/v3");

// src/mixins/with-archive.v2.schema.ts
var import_v387 = require("zod/v3");
var WithArchiveV2Schema = import_v387.z.object({
  isArchived: import_v387.z.boolean().default(false)
});

// src/mixins/with-pages.v2.schema.ts
var import_v388 = require("zod/v3");
var WithPagesV2Schema = import_v388.z.object({
  pagesOrder: import_v388.z.array(PageUidSchema).default([])
});

// src/models/entity.v3.schema.ts
var EntityBaseV3Schema = import_v389.z.object({
  uid: EntityUidSchema,
  displayName: import_v389.z.string().optional(),
  description: import_v389.z.string().optional(),
  tagsUid: import_v389.z.array(TagUidSchema).default([]),
  sheetOverrides: import_v389.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV3Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("character")
});
var CreatureEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("creature")
});
var GroupEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("group"),
  ranks: import_v389.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v389.z.array(EntityUidSchema).default([])
});
var PlaceEntityV3Schema = EntityBaseV3Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v389.z.literal("place") });
var ItemEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("item")
});
var NoteEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("note")
});
var AbilityEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("ability")
});
var StoryEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("story")
});
var EventEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("event")
});
var EntityV3Schema = import_v389.z.discriminatedUnion("type", [
  CharacterEntityV3Schema,
  CreatureEntityV3Schema,
  GroupEntityV3Schema,
  PlaceEntityV3Schema,
  ItemEntityV3Schema,
  NoteEntityV3Schema,
  AbilityEntityV3Schema,
  StoryEntityV3Schema,
  EventEntityV3Schema
]);

// src/models/entity.v4.schema.ts
var EntityBaseV4Schema = EntityBaseV3Schema.merge(WithCreditV1Schema);
var CharacterEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("character")
});
var CreatureEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("creature")
});
var GroupEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("group"),
  ranks: import_v390.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v390.z.array(EntityUidSchema).default([])
});
var PlaceEntityV4Schema = EntityBaseV4Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v390.z.literal("place") });
var ItemEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("item")
});
var NoteEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("note")
});
var AbilityEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("ability")
});
var StoryEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("story")
});
var EventEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("event")
});
var EntityV4Schema = import_v390.z.discriminatedUnion("type", [
  CharacterEntityV4Schema,
  CreatureEntityV4Schema,
  GroupEntityV4Schema,
  PlaceEntityV4Schema,
  ItemEntityV4Schema,
  NoteEntityV4Schema,
  AbilityEntityV4Schema,
  StoryEntityV4Schema,
  EventEntityV4Schema
]);

// src/models/entity.v6.schema.ts
var EntityBaseV6Schema = EntityBaseV4Schema.extend({
  actions: import_v391.z.array(EntityActionV2Schema).default([])
});
var CharacterEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("character")
});
var CreatureEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("creature")
});
var GroupEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("group"),
  ranks: import_v391.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v391.z.array(EntityUidSchema).default([])
});
var PlaceEntityV6Schema = EntityBaseV6Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v391.z.literal("place") });
var ItemEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("item")
});
var NoteEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("note")
});
var AbilityEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("ability")
});
var StoryEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("story")
});
var EventEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("event")
});
var EntityV6Schema = import_v391.z.discriminatedUnion("type", [
  CharacterEntityV6Schema,
  CreatureEntityV6Schema,
  GroupEntityV6Schema,
  PlaceEntityV6Schema,
  ItemEntityV6Schema,
  NoteEntityV6Schema,
  AbilityEntityV6Schema,
  StoryEntityV6Schema,
  EventEntityV6Schema
]);

// src/models/entity.v7.schema.ts
var EntityBaseV7Schema = EntityBaseV6Schema.extend({
  subtypeUid: EntitySubtypeUidSchema.optional()
});
var CharacterEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("character")
});
var CreatureEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("creature")
});
var GroupEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("group"),
  ranks: import_v392.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v392.z.array(EntityUidSchema).default([])
});
var PlaceEntityV7Schema = EntityBaseV7Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v392.z.literal("place") });
var ItemEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("item")
});
var NoteEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("note")
});
var AbilityEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("ability")
});
var StoryEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("story")
});
var EventEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("event")
});
var EntityV7Schema = import_v392.z.discriminatedUnion("type", [
  CharacterEntityV7Schema,
  CreatureEntityV7Schema,
  GroupEntityV7Schema,
  PlaceEntityV7Schema,
  ItemEntityV7Schema,
  NoteEntityV7Schema,
  AbilityEntityV7Schema,
  StoryEntityV7Schema,
  EventEntityV7Schema
]);

// src/models/entity.v8.schema.ts
var ItemKindV31Schema = import_v393.z.discriminatedUnion("kind", [
  import_v393.z.object({
    kind: import_v393.z.literal("container"),
    slots: import_v393.z.number().int().positive()
  }),
  import_v393.z.object({ kind: import_v393.z.literal("countable") })
]);
var EntityBaseV8Schema = EntityBaseV7Schema.extend({
  actions: import_v393.z.array(EntityActionV3Schema).default([]),
  modes: import_v393.z.array(EntityModeV31Schema).default([]),
  stackOrder: import_v393.z.array(StackOrderEntryV31Schema).optional(),
  item: ItemKindV31Schema.optional(),
  synonyms: import_v393.z.array(import_v393.z.string()).optional(),
  shortcutRows: import_v393.z.array(EntityShortcutRowV31Schema).optional()
});
var CharacterEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("character")
});
var CreatureEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("creature")
});
var GroupEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("group"),
  ranks: import_v393.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v393.z.array(EntityUidSchema).default([])
});
var PlaceEntityV8Schema = EntityBaseV8Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v393.z.literal("place") });
var ItemEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("item")
});
var NoteEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("note")
});
var AbilityEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("ability")
});
var StoryEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("story")
});
var EventEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("event")
});
var EntityV8Schema = import_v393.z.discriminatedUnion("type", [
  CharacterEntityV8Schema,
  CreatureEntityV8Schema,
  GroupEntityV8Schema,
  PlaceEntityV8Schema,
  ItemEntityV8Schema,
  NoteEntityV8Schema,
  AbilityEntityV8Schema,
  StoryEntityV8Schema,
  EventEntityV8Schema
]);

// src/models/entity.v9.schema.ts
var EntityBaseV9Schema = EntityBaseV8Schema.omit({
  credit: true
}).merge(WithArtistCreditV1Schema);
var CharacterEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("character")
});
var CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("creature")
});
var GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("group"),
  ranks: import_v394.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v394.z.array(EntityUidSchema).default([])
});
var PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v394.z.literal("place") });
var ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("item")
});
var NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("note")
});
var AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("ability")
});
var StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("story")
});
var EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("event")
});
var EntityV9Schema = import_v394.z.discriminatedUnion("type", [
  CharacterEntityV9Schema,
  CreatureEntityV9Schema,
  GroupEntityV9Schema,
  PlaceEntityV9Schema,
  ItemEntityV9Schema,
  NoteEntityV9Schema,
  AbilityEntityV9Schema,
  StoryEntityV9Schema,
  EventEntityV9Schema
]);

// src/models/entity.v10.schema.ts
var EntityBaseV10Schema = EntityBaseV9Schema.merge(
  WithIconV1Schema
).extend({
  hue: import_v395.z.number().nullable().optional()
});
var CharacterEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("character")
});
var CreatureEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("creature")
});
var GroupEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("group"),
  ranks: import_v395.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v395.z.array(EntityUidSchema).default([])
});
var PlaceEntityV10Schema = EntityBaseV10Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v395.z.literal("place") });
var ItemEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("item")
});
var NoteEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("note")
});
var AbilityEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("ability")
});
var StoryEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("story")
});
var EventEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("event")
});
var EntityV10Schema = import_v395.z.discriminatedUnion("type", [
  CharacterEntityV10Schema,
  CreatureEntityV10Schema,
  GroupEntityV10Schema,
  PlaceEntityV10Schema,
  ItemEntityV10Schema,
  NoteEntityV10Schema,
  AbilityEntityV10Schema,
  StoryEntityV10Schema,
  EventEntityV10Schema
]);

// src/models/entity.v11.schema.ts
var EntityBaseV11Schema = EntityBaseV10Schema.extend({
  modes: import_v396.z.array(EntityModeV35Schema).default([])
});
var CharacterEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("character")
});
var CreatureEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("creature")
});
var GroupEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("group"),
  ranks: import_v396.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v396.z.array(EntityUidSchema).default([])
});
var PlaceEntityV11Schema = EntityBaseV11Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v396.z.literal("place") });
var ItemEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("item")
});
var NoteEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("note")
});
var AbilityEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("ability")
});
var StoryEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("story")
});
var EventEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("event")
});
var EntityV11Schema = import_v396.z.discriminatedUnion("type", [
  CharacterEntityV11Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema
]);

// src/models/entity.v12.schema.ts
var import_v397 = require("zod/v3");
var CharacterEntityV12Schema = CharacterEntityV11Schema.extend({
  activeModes: import_v397.z.array(EntityModeUidSchema).optional()
});
var EntityV12Schema = import_v397.z.discriminatedUnion("type", [
  CharacterEntityV12Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema
]);

// src/models/entity.v13.schema.ts
var actions = { actions: import_v398.z.array(EntityActionV4Schema).default([]) };
var EntityBaseV13Schema = EntityBaseV11Schema.extend(actions);
var CharacterEntityV13Schema = CharacterEntityV12Schema.extend(actions);
var CreatureEntityV13Schema = CreatureEntityV11Schema.extend(actions);
var GroupEntityV13Schema = GroupEntityV11Schema.extend(actions);
var PlaceEntityV13Schema = PlaceEntityV11Schema.extend(actions);
var ItemEntityV13Schema = ItemEntityV11Schema.extend(actions);
var NoteEntityV13Schema = NoteEntityV11Schema.extend(actions);
var AbilityEntityV13Schema = AbilityEntityV11Schema.extend(actions);
var StoryEntityV13Schema = StoryEntityV11Schema.extend(actions);
var EventEntityV13Schema = EventEntityV11Schema.extend(actions);
var EntityV13Schema = import_v398.z.discriminatedUnion("type", [
  CharacterEntityV13Schema,
  CreatureEntityV13Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV13Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema
]);

// src/models/entity.v14.schema.ts
var import_v399 = require("zod/v3");
var EntityTypeV14Schema = import_v399.z.enum([
  ...EntityTypeV1Schema.options,
  "aspect",
  "vehicle"
]);
var unique = { unique: import_v399.z.literal(true).optional() };
var CreatureEntityV14Schema = CreatureEntityV13Schema.extend(unique);
var ItemEntityV14Schema = ItemEntityV13Schema.extend(unique);
var AspectEntityV14Schema = EntityBaseV13Schema.extend({
  type: import_v399.z.literal("aspect")
});
var VehicleEntityV14Schema = EntityBaseV13Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v399.z.literal("vehicle"), ...unique });
var EntityV14Schema = import_v399.z.discriminatedUnion("type", [
  CharacterEntityV13Schema,
  CreatureEntityV14Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV14Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  AspectEntityV14Schema,
  VehicleEntityV14Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema
]);

// src/models/entity.v16.schema.ts
var actions2 = { actions: import_v3100.z.array(EntityActionV6Schema).default([]) };
var EntityBaseV16Schema = EntityBaseV13Schema.extend(actions2);
var CharacterEntityV16Schema = CharacterEntityV13Schema.extend(actions2);
var CreatureEntityV16Schema = CreatureEntityV14Schema.extend(actions2);
var GroupEntityV16Schema = GroupEntityV13Schema.extend(actions2);
var PlaceEntityV16Schema = PlaceEntityV13Schema.extend(actions2);
var ItemEntityV16Schema = ItemEntityV14Schema.extend(actions2);
var NoteEntityV16Schema = NoteEntityV13Schema.extend(actions2);
var AbilityEntityV16Schema = AbilityEntityV13Schema.extend(actions2);
var AspectEntityV16Schema = AspectEntityV14Schema.extend(actions2);
var VehicleEntityV16Schema = VehicleEntityV14Schema.extend(actions2);
var StoryEntityV16Schema = StoryEntityV13Schema.extend(actions2);
var EventEntityV16Schema = EventEntityV13Schema.extend(actions2);
var EntityV16Schema = import_v3100.z.discriminatedUnion("type", [
  CharacterEntityV16Schema,
  CreatureEntityV16Schema,
  GroupEntityV16Schema,
  PlaceEntityV16Schema,
  ItemEntityV16Schema,
  NoteEntityV16Schema,
  AbilityEntityV16Schema,
  AspectEntityV16Schema,
  VehicleEntityV16Schema,
  StoryEntityV16Schema,
  EventEntityV16Schema
]);

// src/models/item-kind.v47.schema.ts
var import_v3101 = require("zod/v3");
var CurrencyV47Schema = import_v3101.z.object({
  abbreviation: import_v3101.z.string().regex(/\S/),
  position: import_v3101.z.enum(["before", "after"]),
  writesPrices: import_v3101.z.boolean()
});
var ItemKindV47Schema = import_v3101.z.discriminatedUnion("kind", [
  import_v3101.z.object({
    kind: import_v3101.z.literal("container"),
    slots: import_v3101.z.number().int().positive()
  }),
  import_v3101.z.object({
    kind: import_v3101.z.literal("countable"),
    currency: CurrencyV47Schema.optional()
  })
]);

// src/models/entity.v17.schema.ts
var item = { item: ItemKindV47Schema.optional() };
var EntityBaseV17Schema = EntityBaseV16Schema.extend(item);
var CharacterEntityV17Schema = CharacterEntityV16Schema.extend(item);
var CreatureEntityV17Schema = CreatureEntityV16Schema.extend(item);
var GroupEntityV17Schema = GroupEntityV16Schema.extend(item);
var PlaceEntityV17Schema = PlaceEntityV16Schema.extend(item);
var ItemEntityV17Schema = ItemEntityV16Schema.extend(item);
var NoteEntityV17Schema = NoteEntityV16Schema.extend(item);
var AbilityEntityV17Schema = AbilityEntityV16Schema.extend(item);
var AspectEntityV17Schema = AspectEntityV16Schema.extend(item);
var VehicleEntityV17Schema = VehicleEntityV16Schema.extend(item);
var StoryEntityV17Schema = StoryEntityV16Schema.extend(item);
var EventEntityV17Schema = EventEntityV16Schema.extend(item);
var EntityV17Schema = import_v3102.z.discriminatedUnion("type", [
  CharacterEntityV17Schema,
  CreatureEntityV17Schema,
  GroupEntityV17Schema,
  PlaceEntityV17Schema,
  ItemEntityV17Schema,
  NoteEntityV17Schema,
  AbilityEntityV17Schema,
  AspectEntityV17Schema,
  VehicleEntityV17Schema,
  StoryEntityV17Schema,
  EventEntityV17Schema
]);

// src/models/entity.v18.schema.ts
var actions3 = { actions: import_v3103.z.array(EntityActionV7Schema).default([]) };
var EntityBaseV18Schema = EntityBaseV17Schema.extend(actions3);
var CharacterEntityV18Schema = CharacterEntityV17Schema.extend(actions3);
var CreatureEntityV18Schema = CreatureEntityV17Schema.extend(actions3);
var GroupEntityV18Schema = GroupEntityV17Schema.extend(actions3);
var PlaceEntityV18Schema = PlaceEntityV17Schema.extend(actions3);
var ItemEntityV18Schema = ItemEntityV17Schema.extend(actions3);
var NoteEntityV18Schema = NoteEntityV17Schema.extend(actions3);
var AbilityEntityV18Schema = AbilityEntityV17Schema.extend(actions3);
var AspectEntityV18Schema = AspectEntityV17Schema.extend(actions3);
var VehicleEntityV18Schema = VehicleEntityV17Schema.extend(actions3);
var StoryEntityV18Schema = StoryEntityV17Schema.extend(actions3);
var EventEntityV18Schema = EventEntityV17Schema.extend(actions3);
var EntityV18Schema = import_v3103.z.discriminatedUnion("type", [
  CharacterEntityV18Schema,
  CreatureEntityV18Schema,
  GroupEntityV18Schema,
  PlaceEntityV18Schema,
  ItemEntityV18Schema,
  NoteEntityV18Schema,
  AbilityEntityV18Schema,
  AspectEntityV18Schema,
  VehicleEntityV18Schema,
  StoryEntityV18Schema,
  EventEntityV18Schema
]);

// src/models/entity.v19.schema.ts
var actions4 = { actions: import_v3104.z.array(EntityActionV8Schema).default([]) };
var EntityBaseV19Schema = EntityBaseV18Schema.extend(actions4);
var CharacterEntityV19Schema = CharacterEntityV18Schema.extend(actions4);
var CreatureEntityV19Schema = CreatureEntityV18Schema.extend(actions4);
var GroupEntityV19Schema = GroupEntityV18Schema.extend(actions4);
var PlaceEntityV19Schema = PlaceEntityV18Schema.extend(actions4);
var ItemEntityV19Schema = ItemEntityV18Schema.extend(actions4);
var NoteEntityV19Schema = NoteEntityV18Schema.extend(actions4);
var AbilityEntityV19Schema = AbilityEntityV18Schema.extend(actions4);
var AspectEntityV19Schema = AspectEntityV18Schema.extend(actions4);
var VehicleEntityV19Schema = VehicleEntityV18Schema.extend(actions4);
var StoryEntityV19Schema = StoryEntityV18Schema.extend(actions4);
var EventEntityV19Schema = EventEntityV18Schema.extend(actions4);
var EntityV19Schema = import_v3104.z.discriminatedUnion("type", [
  CharacterEntityV19Schema,
  CreatureEntityV19Schema,
  GroupEntityV19Schema,
  PlaceEntityV19Schema,
  ItemEntityV19Schema,
  NoteEntityV19Schema,
  AbilityEntityV19Schema,
  AspectEntityV19Schema,
  VehicleEntityV19Schema,
  StoryEntityV19Schema,
  EventEntityV19Schema
]);

// src/models/entity-subtype.v30.schema.ts
var import_v3105 = require("zod/v3");
var EntitySubtypeV30Schema = import_v3105.z.object({
  uid: EntitySubtypeUidSchema,
  name: TranslatableTextV2Schema,
  baseType: EntityTypeV1Schema,
  // A bare icon name, as `with-icon.v1` describes.
  icon: import_v3105.z.string().optional(),
  help: TranslatableTextV2Schema.optional()
});

// src/models/entity-subtype.v43.schema.ts
var EntitySubtypeV43Schema = EntitySubtypeV30Schema.extend({
  baseType: EntityTypeV14Schema
});

// src/models/entity-spawn.v3.schema.ts
var import_v3107 = require("zod/v3");

// src/models/entity-spawn.v2.schema.ts
var import_v3106 = require("zod/v3");
var SpawnOwnerV2Schema = import_v3106.z.discriminatedUnion("kind", [
  import_v3106.z.object({ kind: import_v3106.z.literal("entity"), uid: EntityUidSchema }),
  import_v3106.z.object({ kind: import_v3106.z.literal("spawn"), uid: EntitySpawnUidSchema })
]);
var EntitySpawnV2Schema = import_v3106.z.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  owner: SpawnOwnerV2Schema.optional(),
  label: import_v3106.z.string().optional(),
  activeModes: import_v3106.z.array(EntityModeUidSchema).optional(),
  stackOrder: import_v3106.z.array(StackOrderEntryV31Schema).optional()
}).merge(WithDataV1Schema);

// src/models/entity-spawn.v3.schema.ts
var EntitySpawnV3Schema = EntitySpawnV2Schema.extend({
  choices: import_v3107.z.record(import_v3107.z.string(), import_v3107.z.array(ListOptionV35Schema)).optional()
});

// src/models/random-table.v48.schema.ts
var import_v3109 = require("zod/v3");

// src/models/random-table.v7.schema.ts
var import_v3108 = require("zod/v3");
var RandomTableRowV7Schema = import_v3108.z.object({
  uid: RandomTableRowUidSchema,
  range: import_v3108.z.number().default(1),
  content: import_v3108.z.string(),
  randomTableRefs: import_v3108.z.record(RandomTableUidSchema).optional()
});
var RandomTableV7Schema = import_v3108.z.object({
  uid: RandomTableUidSchema,
  title: import_v3108.z.string(),
  rows: import_v3108.z.array(RandomTableRowV7Schema).default([]),
  diceFormula: import_v3108.z.string().optional()
});

// src/models/random-table.v48.schema.ts
var RandomTableRowV48Schema = RandomTableRowV7Schema.extend({
  key: import_v3109.z.string().optional()
});
var RandomTableV48Schema = RandomTableV7Schema.extend({
  rows: import_v3109.z.array(RandomTableRowV48Schema).default([])
});

// src/models/requirement.v1.schema.ts
var import_v3110 = require("zod/v3");
var ByppFileUrlV1Schema = import_v3110.z.string().url().refine(
  (url) => {
    try {
      return /\.bypp$/i.test(new URL(url).pathname);
    } catch {
      return false;
    }
  },
  { message: "must be the address of a .bypp file" }
);
var RequirementSourceV1Schema = import_v3110.z.object({
  byppUrl: ByppFileUrlV1Schema,
  bundleName: import_v3110.z.string().optional(),
  bundleVersion: import_v3110.z.string().optional()
});
var RequirementV1Schema = import_v3110.z.object({
  category: import_v3110.z.string(),
  uid: import_v3110.z.string(),
  name: import_v3110.z.string().optional(),
  from: RequirementSourceV1Schema.optional()
});

// src/models/scene.v2.schema.ts
var import_v3111 = require("zod/v3");
var SceneV2Schema = import_v3111.z.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.optional(),
  backgroundUid: SceneBackgroundUidSchema.optional(),
  lightPositionX: import_v3111.z.number().optional(),
  lightPositionY: import_v3111.z.number().optional(),
  lightPositionZ: import_v3111.z.number().optional(),
  lightIntensity: import_v3111.z.number().optional(),
  lightColor: import_v3111.z.string().optional(),
  useCustomLightPosition: import_v3111.z.boolean().optional(),
  indoorLight: import_v3111.z.boolean().optional()
});

// src/models/scene-background.v5.schema.ts
var import_v3115 = require("zod/v3");

// src/models/scene-background.v4.schema.ts
var import_v3114 = require("zod/v3");

// src/models/scene-background.v3.schema.ts
var import_v3113 = require("zod/v3");

// src/models/scene-background.v2.schema.ts
var import_v3112 = require("zod/v3");
var SceneBackgroundBaseV2Schema = import_v3112.z.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: import_v3112.z.number().optional()
});
var CustomImageSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV2Schema).extend({
  type: import_v3112.z.literal("customImage")
});
var CustomVideoSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: import_v3112.z.literal("customVideo")
});
var SceneBackgroundV2Schema = import_v3112.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema
]);

// src/models/scene-background.v3.schema.ts
var CustomImageSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV3Schema).extend({
  type: import_v3113.z.literal("customImage")
});
var CustomVideoSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: import_v3113.z.literal("customVideo")
});
var SceneBackgroundV3Schema = import_v3113.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema
]);

// src/models/scene-background.v4.schema.ts
var CustomImageSceneBackgroundV4Schema = CustomImageSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var CustomVideoSceneBackgroundV4Schema = CustomVideoSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var SceneBackgroundV4Schema = import_v3114.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV4Schema
]);

// src/models/scene-background.v5.schema.ts
var CustomImageSceneBackgroundV5Schema = CustomImageSceneBackgroundV4Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);
var CustomVideoSceneBackgroundV5Schema = CustomVideoSceneBackgroundV4Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);
var SceneBackgroundV5Schema = import_v3115.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema
]);

// src/models/scene-map.v5.schema.ts
var import_v3119 = require("zod/v3");

// src/models/scene-map.v4.schema.ts
var import_v3118 = require("zod/v3");

// src/models/scene-map.v3.schema.ts
var import_v3117 = require("zod/v3");

// src/models/scene-map.v2.schema.ts
var import_v3116 = require("zod/v3");
var KNOWN_VTT_SOURCE_FORMATS = ["dd2vtt", "uvtt", "fvtt"];
var SceneMapBaseV2Schema = import_v3116.z.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema,
  sourceFormat: import_v3116.z.string().optional()
});
var CustomImageSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: import_v3116.z.literal("customImage")
});
var CustomVideoSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_v3116.z.literal("customVideo")
});
var SceneMapV2Schema = import_v3116.z.discriminatedUnion("type", [
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema
]);

// src/models/scene-map.v3.schema.ts
var CustomImageSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV3Schema
).extend({
  type: import_v3117.z.literal("customImage")
});
var CustomVideoSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_v3117.z.literal("customVideo")
});
var SceneMapV3Schema = import_v3117.z.discriminatedUnion("type", [
  CustomImageSceneMapV3Schema,
  CustomVideoSceneMapV3Schema
]);

// src/models/scene-map.v4.schema.ts
var CustomImageSceneMapV4Schema = CustomImageSceneMapV3Schema.merge(
  WithCreditV1Schema
);
var CustomVideoSceneMapV4Schema = CustomVideoSceneMapV3Schema.merge(
  WithCreditV1Schema
);
var SceneMapV4Schema = import_v3118.z.discriminatedUnion("type", [
  CustomImageSceneMapV4Schema,
  CustomVideoSceneMapV4Schema
]);

// src/models/scene-map.v5.schema.ts
var CustomImageSceneMapV5Schema = CustomImageSceneMapV4Schema.omit({
  credit: true
}).merge(WithArtistCreditV1Schema);
var CustomVideoSceneMapV5Schema = CustomVideoSceneMapV4Schema.omit({
  credit: true
}).merge(WithArtistCreditV1Schema);
var SceneMapV5Schema = import_v3119.z.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema
]);

// src/models/sheet.v8.schema.ts
var import_v3125 = require("zod/v3");

// src/models/sheet.v5.schema.ts
var import_v3124 = require("zod/v3");

// src/mixins/with-style.v3.schema.ts
var import_v3121 = require("zod/v3");

// src/mixins/with-style.v2.schema.ts
var import_v3120 = require("zod/v3");
var ObjectFitV6Schema = import_v3120.z.enum([
  "cover",
  "contain",
  "fill",
  "none",
  "scale-down"
]);
var WidgetBackgroundV6Schema = import_v3120.z.object({
  assetUid: AssetUidSchema,
  objectFit: ObjectFitV6Schema.optional()
});
var StyleV2Schema = import_v3120.z.object({
  justifyContent: import_v3120.z.string().optional(),
  alignItems: import_v3120.z.string().optional(),
  flexDirection: import_v3120.z.string().optional(),
  lineHeight: import_v3120.z.number().optional(),
  fontFamilyId: import_v3120.z.string().optional(),
  fontScale: import_v3120.z.number().optional(),
  color: import_v3120.z.string().optional(),
  paddingTop: import_v3120.z.number().optional(),
  paddingRight: import_v3120.z.number().optional(),
  paddingBottom: import_v3120.z.number().optional(),
  paddingLeft: import_v3120.z.number().optional(),
  // New in v2:
  borderWidth: import_v3120.z.number().optional(),
  borderStyle: import_v3120.z.string().optional(),
  borderColor: import_v3120.z.string().optional(),
  borderRadius: import_v3120.z.string().optional(),
  background: WidgetBackgroundV6Schema.optional()
}).nullable().optional();
var WithStyleV2Schema = import_v3120.z.object({
  style: StyleV2Schema
});

// src/mixins/with-style.v3.schema.ts
var StyleV3Schema = StyleV2Schema.unwrap().unwrap().extend({
  rotation: import_v3121.z.number().optional()
}).nullable().optional();
var WithStyleV3Schema = import_v3121.z.object({
  style: StyleV3Schema
});

// src/models/sheet.v4.schema.ts
var import_v3123 = require("zod/v3");

// src/models/sheet.v3.schema.ts
var import_v3122 = require("zod/v3");
var SheetV3Schema = import_v3122.z.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV2Schema).extend({
  name: import_v3122.z.string().optional(),
  widgetUids: import_v3122.z.array(WidgetUidSchema).default([]),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/sheet.v4.schema.ts
var SheetV4Schema = SheetV3Schema.extend({
  styles: import_v3123.z.record(import_v3123.z.string(), StyleV2Schema).optional()
});

// src/models/sheet.v5.schema.ts
var SheetV5Schema = SheetV4Schema.extend({
  styles: import_v3124.z.record(import_v3124.z.string(), StyleV3Schema).optional()
});

// src/models/sheet.v6.schema.ts
var SheetV6Schema = SheetV5Schema.merge(WithImagesUrlsV3Schema);

// src/models/sheet.v7.schema.ts
var SheetV7Schema = SheetV6Schema.merge(WithCreditV1Schema);

// src/models/sheet.v8.schema.ts
var SheetV8Schema = SheetV7Schema.extend({
  height: import_v3125.z.number().positive().optional()
});

// src/models/sheet.v9.schema.ts
var SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);

// src/models/tag.v2.schema.ts
var import_v3126 = require("zod/v3");
var TagV2Schema = import_v3126.z.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.optional(),
  useAsFolder: import_v3126.z.boolean().default(false)
});

// src/models/tag.v3.schema.ts
var TagV3Schema = TagV2Schema.merge(WithIconV1Schema);

// src/models/tag-category.v2.schema.ts
var TagCategoryV2Schema = TagCategoryV1Schema.merge(WithIconV1Schema);

// src/models/theme.v25.schema.ts
var import_v3130 = require("zod/v3");

// src/mixins/with-style.v6.schema.ts
var import_v3129 = require("zod/v3");

// src/mixins/with-style.v5.schema.ts
var import_v3128 = require("zod/v3");

// src/mixins/with-style.v4.schema.ts
var import_v3127 = require("zod/v3");
var StyleV4Schema = StyleV3Schema.unwrap().unwrap().extend({
  fontWeight: import_v3127.z.string().optional(),
  fontStyle: import_v3127.z.string().optional()
}).nullable().optional();
var WithStyleV4Schema = import_v3127.z.object({
  style: StyleV4Schema
});

// src/mixins/with-style.v5.schema.ts
var StyleV5Schema = StyleV4Schema.unwrap().unwrap().extend({
  marginTop: import_v3128.z.number().optional(),
  marginRight: import_v3128.z.number().optional(),
  marginBottom: import_v3128.z.number().optional(),
  marginLeft: import_v3128.z.number().optional(),
  backgroundColor: import_v3128.z.string().optional(),
  textDecoration: import_v3128.z.string().optional(),
  backgroundRepeat: import_v3128.z.boolean().optional()
}).nullable().optional();
var WithStyleV5Schema = import_v3128.z.object({
  style: StyleV5Schema
});

// src/mixins/with-style.v6.schema.ts
var SideV6Schema = import_v3129.z.number();
var SidesV6Schema = import_v3129.z.union([
  SideV6Schema,
  import_v3129.z.array(SideV6Schema).refine((sides) => sides.length === 2 || sides.length === 4, {
    message: "two values for vertical and horizontal, or four clockwise"
  })
]);
var StyleV6Schema = StyleV5Schema.unwrap().unwrap().extend({
  margin: SidesV6Schema.optional(),
  padding: SidesV6Schema.optional(),
  borderWidth: SidesV6Schema.optional()
}).nullable().optional();
var WithStyleV6Schema = import_v3129.z.object({
  style: StyleV6Schema
});

// src/models/theme.v25.schema.ts
var ThemeStyleV25Schema = StyleV6Schema.unwrap().unwrap();
var ThemeTagStyleV25Schema = import_v3130.z.object({
  tagUid: TagUidSchema,
  style: ThemeStyleV25Schema
});
var ThemeV25Schema = import_v3130.z.object({
  slug: import_v3130.z.string().optional(),
  elements: import_v3130.z.record(import_v3130.z.string(), ThemeStyleV25Schema).default({}),
  tagStyles: import_v3130.z.array(ThemeTagStyleV25Schema).default([])
});

// src/models/variable.v23.schema.ts
var import_v3135 = require("zod/v3");

// src/models/variable.v21.schema.ts
var import_v3133 = require("zod/v3");

// src/models/variable.v20.schema.ts
var import_v3132 = require("zod/v3");

// src/models/variable.v19.schema.ts
var import_v3131 = require("zod/v3");
var prompts = { prompts: import_v3131.z.array(ActionPromptV44Schema).optional() };
var ActionSectionsV44Schema = ActionSectionsV42Schema.extend(prompts);
var RollVariableV19Schema = RollVariableV18Schema.extend(prompts);
var VariableV19Schema = import_v3131.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV19Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v20.schema.ts
var ActionSectionsV45Schema = ActionSectionsV44Schema.extend(withActionZoneV45);
var RollVariableV20Schema = RollVariableV19Schema.extend(withActionZoneV45);
var VariableV20Schema = import_v3132.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV20Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v21.schema.ts
var ActionSectionsV48Schema = ActionSectionsV45Schema.extend(withActionZoneV48);
var RollVariableV21Schema = RollVariableV20Schema.extend(withActionZoneV48);
var VariableV21Schema = import_v3133.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV21Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v22.schema.ts
var import_v3134 = require("zod/v3");
var hideable = {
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
  isHiddenFromAbilities: import_v3134.z.boolean().optional()
};
var NumberVariableV22Schema = NumberVariableV17Schema.extend(hideable);
var TextVariableV22Schema = TextVariableV16Schema.extend(hideable);
var BooleanVariableV22Schema = BooleanVariableV16Schema.extend(hideable);
var ChoiceVariableV22Schema = ChoiceVariableV16Schema.extend(hideable);
var FormulaVariableV22Schema = FormulaVariableV17Schema.extend(hideable);
var RollVariableV22Schema = RollVariableV21Schema.extend(hideable);
var DataTableRefVariableV22Schema = DataTableRefVariableV16Schema.extend(hideable);
var DataTableLookupVariableV22Schema = DataTableLookupVariableV16Schema.extend(hideable);
var ImageVariableV22Schema = ImageVariableV16Schema.extend(hideable);
var DataTableDirectLookupVariableV22Schema = DataTableDirectLookupVariableV16Schema.extend(hideable);
var EntityRefVariableV22Schema = EntityRefVariableV16Schema.extend(hideable);
var EntityLookupVariableV22Schema = EntityLookupVariableV16Schema.extend(hideable);
var EntitySpawnRefVariableV22Schema = EntitySpawnRefVariableV16Schema.extend(hideable);
var VariableV22Schema = import_v3134.z.discriminatedUnion("type", [
  NumberVariableV22Schema,
  TextVariableV22Schema,
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  FormulaVariableV22Schema,
  RollVariableV22Schema,
  DataTableRefVariableV22Schema,
  DataTableLookupVariableV22Schema,
  ImageVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntitySpawnRefVariableV22Schema
]);

// src/models/variable.v23.schema.ts
var ActionSectionsV51Schema = ActionSectionsV48Schema.extend(
  withEntityQuantityV51
);
var RollVariableV23Schema = RollVariableV22Schema.extend(
  withEntityQuantityV51
);
var VariableV23Schema = import_v3135.z.discriminatedUnion("type", [
  NumberVariableV22Schema,
  TextVariableV22Schema,
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  FormulaVariableV22Schema,
  RollVariableV23Schema,
  DataTableRefVariableV22Schema,
  DataTableLookupVariableV22Schema,
  ImageVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntitySpawnRefVariableV22Schema
]);

// src/models/widget.v46.schema.ts
var import_v3148 = require("zod/v3");

// src/models/widget.v19.schema.ts
var import_v3147 = require("zod/v3");

// src/models/widget.v18.schema.ts
var import_v3146 = require("zod/v3");

// src/models/widget.v17.schema.ts
var import_v3145 = require("zod/v3");

// src/models/widget.v16.schema.ts
var import_v3144 = require("zod/v3");

// src/models/widget.v15.schema.ts
var import_v3143 = require("zod/v3");

// src/models/widget.v6.schema.ts
var import_v3138 = require("zod/v3");

// src/models/widget.v5.schema.ts
var import_v3137 = require("zod/v3");

// src/models/entity-image-format.v5.schema.ts
var import_v3136 = require("zod/v3");
var ENTITY_IMAGE_RENDITIONS = [
  "original",
  "thumbnail",
  "square",
  "closeup"
];
var EntityImageFormatV5Schema = import_v3136.z.enum(ENTITY_IMAGE_RENDITIONS);

// src/models/widget.v5.schema.ts
var EntityImageObjectFitV5Schema = import_v3137.z.enum([
  "contain",
  "cover",
  "fill",
  "none",
  "scale-down"
]);
var WidgetEntityImageV5Schema = WidgetBaseV1Schema.extend({
  type: import_v3137.z.literal("entityImage"),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional()
});
var WidgetV5Schema = import_v3137.z.discriminatedUnion("type", [
  WidgetEmptyV1Schema,
  WidgetBigNumberV1Schema,
  WidgetPlainTextV1Schema,
  WidgetToggleV1Schema,
  WidgetBulletListV1Schema,
  WidgetInlineListV1Schema,
  WidgetPipsV1Schema,
  WidgetBarV1Schema,
  WidgetEntityImageV5Schema
]);

// src/models/widget.v6.schema.ts
var WidgetEmptyV6Schema = WidgetEmptyV1Schema.merge(WithStyleV2Schema);
var WidgetBigNumberV6Schema = WidgetBigNumberV1Schema.merge(WithStyleV2Schema);
var WidgetPlainTextV6Schema = WidgetPlainTextV1Schema.merge(WithStyleV2Schema);
var WidgetToggleV6Schema = WidgetToggleV1Schema.merge(WithStyleV2Schema);
var WidgetBulletListV6Schema = WidgetBulletListV1Schema.merge(WithStyleV2Schema);
var WidgetInlineListV6Schema = WidgetInlineListV1Schema.merge(WithStyleV2Schema);
var WidgetPipsV6Schema = WidgetPipsV1Schema.merge(WithStyleV2Schema);
var WidgetBarV6Schema = WidgetBarV1Schema.merge(WithStyleV2Schema);
var WidgetEntityImageV6Schema = WidgetEntityImageV5Schema.merge(WithStyleV2Schema);
var WidgetV6Schema = import_v3138.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema,
  WidgetBigNumberV6Schema,
  WidgetPlainTextV6Schema,
  WidgetToggleV6Schema,
  WidgetBulletListV6Schema,
  WidgetInlineListV6Schema,
  WidgetPipsV6Schema,
  WidgetBarV6Schema,
  WidgetEntityImageV6Schema
]);

// src/models/widget.v7.schema.ts
var import_v3139 = require("zod/v3");
var WidgetWheelV7Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).extend({
  type: import_v3139.z.literal("wheel"),
  readingPosition: import_v3139.z.string().optional(),
  labelOrientation: import_v3139.z.string().optional(),
  radius: import_v3139.z.number().optional()
});
var WidgetV7Schema = import_v3139.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV3Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV3Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV3Schema),
  WidgetToggleV6Schema.merge(WithStyleV3Schema),
  WidgetBulletListV6Schema.merge(WithStyleV3Schema),
  WidgetInlineListV6Schema.merge(WithStyleV3Schema),
  WidgetPipsV6Schema.merge(WithStyleV3Schema),
  WidgetBarV6Schema.merge(WithStyleV3Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV3Schema),
  WidgetWheelV7Schema
]);

// src/models/widget.v8.schema.ts
var import_v3140 = require("zod/v3");
var WithWidgetActionsV8Schema = import_v3140.z.object({
  actionsVariablesUids: import_v3140.z.array(VariableUidSchema).optional()
});
var WidgetActionRollV8Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).merge(WithWidgetActionsV8Schema).extend({
  type: import_v3140.z.literal("actionRoll")
});
var WidgetV8Schema = import_v3140.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetPlainTextV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetToggleV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetBulletListV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetInlineListV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetPipsV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema),
  WidgetBarV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetWheelV7Schema.merge(WithWidgetActionsV8Schema),
  WidgetActionRollV8Schema
]);

// src/models/widget.v9.schema.ts
var import_v3141 = require("zod/v3");
var WidgetActionRollV9Schema = WidgetActionRollV8Schema.merge(WithCreditV1Schema);
var WidgetV9Schema = import_v3141.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithWidgetActionsV8Schema).merge(
    WithCreditV1Schema
  ),
  WidgetActionRollV9Schema
]);

// src/models/widget.v14.schema.ts
var import_v3142 = require("zod/v3");
var WidgetEntityGridV14Schema = WidgetBaseV1Schema.extend({
  type: import_v3142.z.literal("entityGrid"),
  gapX: import_v3142.z.number().optional(),
  gapY: import_v3142.z.number().optional(),
  imageWidth: import_v3142.z.number().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV14Schema = import_v3142.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV6Schema),
  WidgetEntityGridV14Schema
]);

// src/models/widget.v15.schema.ts
var PipsLayoutV15Schema = import_v3143.z.enum(["wrap", "path"]);
var WidgetPipsV15Schema = WidgetPipsV6Schema.extend({
  layout: PipsLayoutV15Schema.optional(),
  curve: import_v3143.z.number().optional(),
  startAngle: import_v3143.z.number().optional(),
  closed: import_v3143.z.boolean().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV15Schema = import_v3143.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV15Schema,
  WidgetBarV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV6Schema),
  WidgetEntityGridV14Schema
]);

// src/models/widget.v16.schema.ts
var NO_CREDIT2 = { credit: true };
var [
  empty,
  bigNumber,
  plainText,
  toggle,
  bulletList,
  inlineList,
  ,
  bar,
  entityImage,
  wheel,
  actionRoll,
  entityGrid
] = WidgetV15Schema.options;
var WidgetPipsV16Schema = WidgetPipsV15Schema.omit(NO_CREDIT2).merge(
  WithArtistCreditV1Schema
);
var WidgetActionRollV16Schema = actionRoll.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema);
var WidgetEntityGridV16Schema = entityGrid.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema);
var WidgetV16Schema = import_v3144.z.discriminatedUnion("type", [
  empty.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  bigNumber.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  plainText.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  toggle.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  bulletList.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  inlineList.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  WidgetPipsV16Schema,
  bar.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  entityImage.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  wheel.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  WidgetActionRollV16Schema,
  WidgetEntityGridV16Schema
]);

// src/models/widget.v17.schema.ts
var WidgetLaneV17Schema = import_v3145.z.object({
  index: import_v3145.z.number().int().nonnegative(),
  weight: import_v3145.z.number(),
  audience: import_v3145.z.string().optional(),
  grow: import_v3145.z.number().positive().optional()
});
var WITH_LANE = { lane: WidgetLaneV17Schema.optional() };
var [
  empty2,
  bigNumber2,
  plainText2,
  toggle2,
  bulletList2,
  inlineList2,
  ,
  bar2,
  entityImage2,
  wheel2
] = WidgetV16Schema.options;
var WidgetPipsV17Schema = WidgetPipsV16Schema.extend(WITH_LANE);
var WidgetActionRollV17Schema = WidgetActionRollV16Schema.extend(WITH_LANE);
var WidgetEntityGridV17Schema = WidgetEntityGridV16Schema.extend(WITH_LANE);
var WidgetV17Schema = import_v3145.z.discriminatedUnion("type", [
  empty2.extend(WITH_LANE),
  bigNumber2.extend(WITH_LANE),
  plainText2.extend(WITH_LANE),
  toggle2.extend(WITH_LANE),
  bulletList2.extend(WITH_LANE),
  inlineList2.extend(WITH_LANE),
  WidgetPipsV17Schema,
  bar2.extend(WITH_LANE),
  entityImage2.extend(WITH_LANE),
  wheel2.extend(WITH_LANE),
  WidgetActionRollV17Schema,
  WidgetEntityGridV17Schema
]);

// src/models/widget.v18.schema.ts
var WidgetSlotV18Schema = import_v3146.z.object({
  kind: import_v3146.z.string(),
  weight: import_v3146.z.number(),
  laneUid: AttributesSetLaneUidSchema.optional(),
  place: import_v3146.z.string().optional(),
  visibility: import_v3146.z.string().optional(),
  audience: import_v3146.z.string().optional()
});
var WITH_SLOT = { slot: WidgetSlotV18Schema.optional() };
var NO_LANE = { lane: true };
var [
  empty3,
  bigNumber3,
  plainText3,
  toggle3,
  bulletList3,
  inlineList3,
  ,
  bar3,
  entityImage3,
  wheel3
] = WidgetV17Schema.options;
var WidgetPipsV18Schema = WidgetPipsV17Schema.omit(NO_LANE).extend(
  WITH_SLOT
);
var WidgetActionRollV18Schema = WidgetActionRollV17Schema.omit(NO_LANE).extend(WITH_SLOT);
var WidgetEntityGridV18Schema = WidgetEntityGridV17Schema.omit(NO_LANE).extend(WITH_SLOT);
var WidgetV18Schema = import_v3146.z.discriminatedUnion("type", [
  empty3.omit(NO_LANE).extend(WITH_SLOT),
  bigNumber3.omit(NO_LANE).extend(WITH_SLOT),
  plainText3.omit(NO_LANE).extend(WITH_SLOT),
  toggle3.omit(NO_LANE).extend(WITH_SLOT),
  bulletList3.omit(NO_LANE).extend(WITH_SLOT),
  inlineList3.omit(NO_LANE).extend(WITH_SLOT),
  WidgetPipsV18Schema,
  bar3.omit(NO_LANE).extend(WITH_SLOT),
  entityImage3.omit(NO_LANE).extend(WITH_SLOT),
  wheel3.omit(NO_LANE).extend(WITH_SLOT),
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema
]);

// src/models/widget.v19.schema.ts
var [
  empty4,
  bigNumber4,
  plainText4,
  toggle4,
  bulletList4,
  inlineList4,
  ,
  bar4,
  entityImage4,
  wheel4
] = WidgetV18Schema.options;
var WidgetBigNumberV19Schema = bigNumber4.extend({
  icon: import_v3147.z.string().optional()
});
var WidgetV19Schema = import_v3147.z.discriminatedUnion("type", [
  empty4,
  WidgetBigNumberV19Schema,
  plainText4,
  toggle4,
  bulletList4,
  inlineList4,
  WidgetPipsV18Schema,
  bar4,
  entityImage4,
  wheel4,
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema
]);

// src/models/widget.v46.schema.ts
var [
  empty5,
  ,
  plainText5,
  toggle5,
  bulletList5,
  inlineList5,
  pips,
  bar5,
  entityImage5,
  wheel5,
  actionRoll2,
  entityGrid2
] = WidgetV19Schema.options;
var WidgetBigNumberV46Schema = WidgetBigNumberV19Schema.extend({
  showMax: import_v3148.z.boolean().optional()
});
var WidgetV46Schema = import_v3148.z.discriminatedUnion("type", [
  empty5,
  WidgetBigNumberV46Schema,
  plainText5,
  toggle5,
  bulletList5,
  inlineList5,
  pips,
  bar5,
  entityImage5,
  wheel5,
  actionRoll2,
  entityGrid2
]);

// src/schemas/bypp.v4.schema.ts
var import_v3152 = require("zod/v3");

// src/models/dialect.v2.schema.ts
var import_v3149 = require("zod/v3");
var DialectFontV2Schema = import_v3149.z.object({
  fontFamily: import_v3149.z.string(),
  fontUrl: import_v3149.z.string().url()
});
var DialectV2Schema = import_v3149.z.object({
  uid: DialectUidSchema,
  name: import_v3149.z.string(),
  font: DialectFontV2Schema,
  order: import_v3149.z.number().optional(),
  spokenByEntitiesUids: import_v3149.z.array(EntityUidSchema).default([])
});

// src/models/entity.v2.schema.ts
var import_v3150 = require("zod/v3");
var EntityBaseV2Schema = import_v3150.z.object({
  uid: EntityUidSchema,
  displayName: import_v3150.z.string().optional(),
  description: import_v3150.z.string().optional(),
  tagsUid: import_v3150.z.array(TagUidSchema).default([]),
  sheetOverrides: import_v3150.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV2Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("character")
});
var CreatureEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("creature")
});
var GroupEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("group"),
  ranks: import_v3150.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v3150.z.array(EntityUidSchema).default([])
});
var PlaceEntityV2Schema = EntityBaseV2Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v3150.z.literal("place") });
var ItemEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("item")
});
var NoteEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("note")
});
var AbilityEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("ability")
});
var StoryEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("story")
});
var EventEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("event")
});
var EntityV2Schema = import_v3150.z.discriminatedUnion("type", [
  CharacterEntityV2Schema,
  CreatureEntityV2Schema,
  GroupEntityV2Schema,
  PlaceEntityV2Schema,
  ItemEntityV2Schema,
  NoteEntityV2Schema,
  AbilityEntityV2Schema,
  StoryEntityV2Schema,
  EventEntityV2Schema
]);

// src/models/random-table.v2.schema.ts
var import_v3151 = require("zod/v3");
var RandomTableRowV2Schema = import_v3151.z.object({
  uid: RandomTableRowUidSchema,
  range: import_v3151.z.number().default(1),
  content: import_v3151.z.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV2Schema = import_v3151.z.object({
  uid: RandomTableUidSchema,
  title: import_v3151.z.string(),
  rows: import_v3151.z.array(RandomTableRowV2Schema).default([])
});

// src/schemas/bypp.v4.schema.ts
var ParentAttributionV4Schema = import_v3152.z.object({
  bundleName: import_v3152.z.string().min(1),
  authorName: import_v3152.z.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: import_v3152.z.string().url().optional()
});
var BeyondPaperV4Schema = import_v3152.z.object({
  // Format metadata
  version: import_v3152.z.literal(4),
  format: import_v3152.z.literal("bypp"),
  // Bundle metadata
  name: import_v3152.z.string(),
  exportedAt: import_v3152.z.string(),
  bundleVersion: import_v3152.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3152.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3152.z.array(import_v3152.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3152.z.array(DialectV2Schema).default([]),
  entities: import_v3152.z.array(EntityV2Schema).default([]),
  pages: import_v3152.z.array(PageV1Schema).default([]),
  chunks: import_v3152.z.array(ChunkV2Schema).default([]),
  datasets: import_v3152.z.array(DatasetV2Schema).default([]),
  variables: import_v3152.z.array(VariableV2Schema).default([]),
  widgets: import_v3152.z.array(WidgetV1Schema).default([]),
  sheets: import_v3152.z.array(SheetV3Schema).default([]),
  dataTables: import_v3152.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3152.z.array(RandomTableV2Schema).default([]),
  tags: import_v3152.z.array(TagV2Schema).default([]),
  tagCategories: import_v3152.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3152.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3152.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3152.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3152.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v51.schema.ts
var BeyondPaperV51Schema = import_v3153.z.object({
  // Format metadata
  version: import_v3153.z.literal(51),
  format: import_v3153.z.literal("bypp"),
  // Bundle metadata
  name: import_v3153.z.string(),
  exportedAt: import_v3153.z.string(),
  bundleVersion: import_v3153.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3153.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3153.z.array(import_v3153.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3153.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3153.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3153.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3153.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3153.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3153.z.array(EntityV19Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3153.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3153.z.array(PageV1Schema).default([]),
  chunks: import_v3153.z.array(ChunkV49Schema).default([]),
  datasets: import_v3153.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3153.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3153.z.array(VariableV23Schema).default([]),
  widgets: import_v3153.z.array(WidgetV46Schema).default([]),
  sheets: import_v3153.z.array(SheetV9Schema).default([]),
  dataTables: import_v3153.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3153.z.array(RandomTableV48Schema).default([]),
  tags: import_v3153.z.array(TagV3Schema).default([]),
  tagCategories: import_v3153.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3153.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3153.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3153.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3153.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v1.schema.ts
var import_v3154 = require("zod/v3");
var BeyondPaperV1Schema = import_v3154.z.object({
  // Format metadata
  version: import_v3154.z.literal(1),
  format: import_v3154.z.literal("bypp"),
  // Bundle metadata
  name: import_v3154.z.string(),
  exportedAt: import_v3154.z.string(),
  bundleVersion: import_v3154.z.string(),
  // Content
  dialects: import_v3154.z.array(DialectV1Schema),
  entities: import_v3154.z.array(EntityV1Schema),
  pages: import_v3154.z.array(PageV1Schema),
  chunks: import_v3154.z.array(ChunkV1Schema),
  datasets: import_v3154.z.array(DatasetV1Schema),
  variables: import_v3154.z.array(VariableV1Schema),
  widgets: import_v3154.z.array(WidgetV1Schema),
  randomTables: import_v3154.z.array(RandomTableV1Schema),
  tags: import_v3154.z.array(TagV1Schema),
  tagCategories: import_v3154.z.array(TagCategoryV1Schema),
  scenes: import_v3154.z.array(SceneV1Schema),
  sceneMaps: import_v3154.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_v3154.z.array(SceneBackgroundV1Schema),
  assets: import_v3154.z.array(AssetV1Schema)
});

// src/schemas/bypp.v2.schema.ts
var import_v3155 = require("zod/v3");
var BeyondPaperV2Schema = import_v3155.z.object({
  // Format metadata
  version: import_v3155.z.literal(2),
  format: import_v3155.z.literal("bypp"),
  // Bundle metadata
  name: import_v3155.z.string(),
  exportedAt: import_v3155.z.string(),
  bundleVersion: import_v3155.z.string(),
  // Content
  dialects: import_v3155.z.array(DialectV1Schema),
  entities: import_v3155.z.array(EntityV1Schema),
  pages: import_v3155.z.array(PageV1Schema),
  chunks: import_v3155.z.array(ChunkV1Schema),
  datasets: import_v3155.z.array(DatasetV1Schema),
  variables: import_v3155.z.array(VariableV2Schema),
  widgets: import_v3155.z.array(WidgetV1Schema),
  sheets: import_v3155.z.array(SheetV2Schema),
  dataTables: import_v3155.z.array(DataTableV2Schema),
  randomTables: import_v3155.z.array(RandomTableV1Schema),
  tags: import_v3155.z.array(TagV1Schema),
  tagCategories: import_v3155.z.array(TagCategoryV1Schema),
  scenes: import_v3155.z.array(SceneV1Schema),
  sceneMaps: import_v3155.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_v3155.z.array(SceneBackgroundV1Schema),
  assets: import_v3155.z.array(AssetV1Schema)
});

// src/schemas/bypp.v5.schema.ts
var import_v3156 = require("zod/v3");
var BeyondPaperV5Schema = import_v3156.z.object({
  // Format metadata
  version: import_v3156.z.literal(5),
  format: import_v3156.z.literal("bypp"),
  // Bundle metadata
  name: import_v3156.z.string(),
  exportedAt: import_v3156.z.string(),
  bundleVersion: import_v3156.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3156.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3156.z.array(import_v3156.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3156.z.array(DialectV2Schema).default([]),
  entities: import_v3156.z.array(EntityV2Schema).default([]),
  pages: import_v3156.z.array(PageV1Schema).default([]),
  chunks: import_v3156.z.array(ChunkV2Schema).default([]),
  datasets: import_v3156.z.array(DatasetV2Schema).default([]),
  variables: import_v3156.z.array(VariableV5Schema).default([]),
  widgets: import_v3156.z.array(WidgetV5Schema).default([]),
  sheets: import_v3156.z.array(SheetV3Schema).default([]),
  dataTables: import_v3156.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3156.z.array(RandomTableV2Schema).default([]),
  tags: import_v3156.z.array(TagV2Schema).default([]),
  tagCategories: import_v3156.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3156.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3156.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3156.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3156.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v6.schema.ts
var import_v3157 = require("zod/v3");
var BeyondPaperV6Schema = import_v3157.z.object({
  // Format metadata
  version: import_v3157.z.literal(6),
  format: import_v3157.z.literal("bypp"),
  // Bundle metadata
  name: import_v3157.z.string(),
  exportedAt: import_v3157.z.string(),
  bundleVersion: import_v3157.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3157.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3157.z.array(import_v3157.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3157.z.array(DialectV2Schema).default([]),
  entities: import_v3157.z.array(EntityV2Schema).default([]),
  pages: import_v3157.z.array(PageV1Schema).default([]),
  chunks: import_v3157.z.array(ChunkV2Schema).default([]),
  datasets: import_v3157.z.array(DatasetV2Schema).default([]),
  variables: import_v3157.z.array(VariableV6Schema).default([]),
  widgets: import_v3157.z.array(WidgetV5Schema).default([]),
  sheets: import_v3157.z.array(SheetV3Schema).default([]),
  dataTables: import_v3157.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3157.z.array(RandomTableV2Schema).default([]),
  tags: import_v3157.z.array(TagV2Schema).default([]),
  tagCategories: import_v3157.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3157.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3157.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3157.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3157.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v7.schema.ts
var import_v3158 = require("zod/v3");
var BeyondPaperV7Schema = import_v3158.z.object({
  // Format metadata
  version: import_v3158.z.literal(7),
  format: import_v3158.z.literal("bypp"),
  // Bundle metadata
  name: import_v3158.z.string(),
  exportedAt: import_v3158.z.string(),
  bundleVersion: import_v3158.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3158.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3158.z.array(import_v3158.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3158.z.array(DialectV2Schema).default([]),
  entities: import_v3158.z.array(EntityV2Schema).default([]),
  pages: import_v3158.z.array(PageV1Schema).default([]),
  chunks: import_v3158.z.array(ChunkV2Schema).default([]),
  datasets: import_v3158.z.array(DatasetV2Schema).default([]),
  variables: import_v3158.z.array(VariableV6Schema).default([]),
  widgets: import_v3158.z.array(WidgetV5Schema).default([]),
  sheets: import_v3158.z.array(SheetV3Schema).default([]),
  dataTables: import_v3158.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3158.z.array(RandomTableV7Schema).default([]),
  tags: import_v3158.z.array(TagV2Schema).default([]),
  tagCategories: import_v3158.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3158.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3158.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3158.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3158.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v8.schema.ts
var import_v3159 = require("zod/v3");
var BeyondPaperV8Schema = import_v3159.z.object({
  // Format metadata
  version: import_v3159.z.literal(8),
  format: import_v3159.z.literal("bypp"),
  // Bundle metadata
  name: import_v3159.z.string(),
  exportedAt: import_v3159.z.string(),
  bundleVersion: import_v3159.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3159.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3159.z.array(import_v3159.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3159.z.array(DialectV2Schema).default([]),
  entities: import_v3159.z.array(EntityV2Schema).default([]),
  pages: import_v3159.z.array(PageV1Schema).default([]),
  chunks: import_v3159.z.array(ChunkV2Schema).default([]),
  datasets: import_v3159.z.array(DatasetV2Schema).default([]),
  variables: import_v3159.z.array(VariableV6Schema).default([]),
  widgets: import_v3159.z.array(WidgetV6Schema).default([]),
  sheets: import_v3159.z.array(SheetV4Schema).default([]),
  dataTables: import_v3159.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3159.z.array(RandomTableV7Schema).default([]),
  tags: import_v3159.z.array(TagV2Schema).default([]),
  tagCategories: import_v3159.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3159.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3159.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3159.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3159.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v9.schema.ts
var import_v3160 = require("zod/v3");
var BeyondPaperV9Schema = import_v3160.z.object({
  // Format metadata
  version: import_v3160.z.literal(9),
  format: import_v3160.z.literal("bypp"),
  // Bundle metadata
  name: import_v3160.z.string(),
  exportedAt: import_v3160.z.string(),
  bundleVersion: import_v3160.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3160.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3160.z.array(import_v3160.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3160.z.array(DialectV2Schema).default([]),
  entities: import_v3160.z.array(EntityV2Schema).default([]),
  pages: import_v3160.z.array(PageV1Schema).default([]),
  chunks: import_v3160.z.array(ChunkV2Schema).default([]),
  datasets: import_v3160.z.array(DatasetV2Schema).default([]),
  variables: import_v3160.z.array(VariableV7Schema).default([]),
  widgets: import_v3160.z.array(WidgetV7Schema).default([]),
  sheets: import_v3160.z.array(SheetV5Schema).default([]),
  dataTables: import_v3160.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3160.z.array(RandomTableV7Schema).default([]),
  tags: import_v3160.z.array(TagV2Schema).default([]),
  tagCategories: import_v3160.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3160.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3160.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3160.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3160.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v10.schema.ts
var import_v3161 = require("zod/v3");
var BeyondPaperV10Schema = import_v3161.z.object({
  // Format metadata
  version: import_v3161.z.literal(10),
  format: import_v3161.z.literal("bypp"),
  // Bundle metadata
  name: import_v3161.z.string(),
  exportedAt: import_v3161.z.string(),
  bundleVersion: import_v3161.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3161.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3161.z.array(import_v3161.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3161.z.array(DialectV2Schema).default([]),
  entities: import_v3161.z.array(EntityV3Schema).default([]),
  pages: import_v3161.z.array(PageV1Schema).default([]),
  chunks: import_v3161.z.array(ChunkV2Schema).default([]),
  datasets: import_v3161.z.array(DatasetV2Schema).default([]),
  variables: import_v3161.z.array(VariableV7Schema).default([]),
  widgets: import_v3161.z.array(WidgetV7Schema).default([]),
  sheets: import_v3161.z.array(SheetV6Schema).default([]),
  dataTables: import_v3161.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3161.z.array(RandomTableV7Schema).default([]),
  tags: import_v3161.z.array(TagV2Schema).default([]),
  tagCategories: import_v3161.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3161.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3161.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_v3161.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_v3161.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v11.schema.ts
var import_v3162 = require("zod/v3");
var BeyondPaperV11Schema = import_v3162.z.object({
  // Format metadata
  version: import_v3162.z.literal(11),
  format: import_v3162.z.literal("bypp"),
  // Bundle metadata
  name: import_v3162.z.string(),
  exportedAt: import_v3162.z.string(),
  bundleVersion: import_v3162.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3162.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3162.z.array(import_v3162.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3162.z.array(DialectV2Schema).default([]),
  entities: import_v3162.z.array(EntityV3Schema).default([]),
  pages: import_v3162.z.array(PageV1Schema).default([]),
  chunks: import_v3162.z.array(ChunkV11Schema).default([]),
  datasets: import_v3162.z.array(DatasetV2Schema).default([]),
  variables: import_v3162.z.array(VariableV7Schema).default([]),
  widgets: import_v3162.z.array(WidgetV7Schema).default([]),
  sheets: import_v3162.z.array(SheetV6Schema).default([]),
  dataTables: import_v3162.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3162.z.array(RandomTableV7Schema).default([]),
  tags: import_v3162.z.array(TagV2Schema).default([]),
  tagCategories: import_v3162.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3162.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3162.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_v3162.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_v3162.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v12.schema.ts
var import_v3163 = require("zod/v3");
var BeyondPaperV12Schema = import_v3163.z.object({
  // Format metadata
  version: import_v3163.z.literal(12),
  format: import_v3163.z.literal("bypp"),
  // Bundle metadata
  name: import_v3163.z.string(),
  exportedAt: import_v3163.z.string(),
  bundleVersion: import_v3163.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3163.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3163.z.array(import_v3163.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3163.z.array(DialectV2Schema).default([]),
  entities: import_v3163.z.array(EntityV3Schema).default([]),
  pages: import_v3163.z.array(PageV1Schema).default([]),
  chunks: import_v3163.z.array(ChunkV11Schema).default([]),
  datasets: import_v3163.z.array(DatasetV2Schema).default([]),
  variables: import_v3163.z.array(VariableV7Schema).default([]),
  widgets: import_v3163.z.array(WidgetV8Schema).default([]),
  sheets: import_v3163.z.array(SheetV6Schema).default([]),
  dataTables: import_v3163.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3163.z.array(RandomTableV7Schema).default([]),
  tags: import_v3163.z.array(TagV2Schema).default([]),
  tagCategories: import_v3163.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3163.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3163.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_v3163.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_v3163.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v13.schema.ts
var import_v3164 = require("zod/v3");
var BeyondPaperV13Schema = import_v3164.z.object({
  // Format metadata
  version: import_v3164.z.literal(13),
  format: import_v3164.z.literal("bypp"),
  // Bundle metadata
  name: import_v3164.z.string(),
  exportedAt: import_v3164.z.string(),
  bundleVersion: import_v3164.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3164.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3164.z.array(import_v3164.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3164.z.array(DialectV2Schema).default([]),
  entities: import_v3164.z.array(EntityV4Schema).default([]),
  pages: import_v3164.z.array(PageV1Schema).default([]),
  chunks: import_v3164.z.array(ChunkV11Schema).default([]),
  datasets: import_v3164.z.array(DatasetV2Schema).default([]),
  variables: import_v3164.z.array(VariableV7Schema).default([]),
  widgets: import_v3164.z.array(WidgetV9Schema).default([]),
  sheets: import_v3164.z.array(SheetV7Schema).default([]),
  dataTables: import_v3164.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3164.z.array(RandomTableV7Schema).default([]),
  tags: import_v3164.z.array(TagV2Schema).default([]),
  tagCategories: import_v3164.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3164.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3164.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3164.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3164.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v14.schema.ts
var import_v3165 = require("zod/v3");

// src/models/bundle-image.v14.schema.ts
var BundleImageV14Schema = WithImagesUrlsV3Schema.merge(WithCreditV1Schema);

// src/schemas/bypp.v14.schema.ts
var BeyondPaperV14Schema = import_v3165.z.object({
  // Format metadata
  version: import_v3165.z.literal(14),
  format: import_v3165.z.literal("bypp"),
  // Bundle metadata
  name: import_v3165.z.string(),
  exportedAt: import_v3165.z.string(),
  bundleVersion: import_v3165.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3165.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3165.z.array(import_v3165.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3165.z.array(DialectV2Schema).default([]),
  entities: import_v3165.z.array(EntityV4Schema).default([]),
  pages: import_v3165.z.array(PageV1Schema).default([]),
  chunks: import_v3165.z.array(ChunkV11Schema).default([]),
  datasets: import_v3165.z.array(DatasetV2Schema).default([]),
  variables: import_v3165.z.array(VariableV7Schema).default([]),
  widgets: import_v3165.z.array(WidgetV9Schema).default([]),
  sheets: import_v3165.z.array(SheetV7Schema).default([]),
  dataTables: import_v3165.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3165.z.array(RandomTableV7Schema).default([]),
  tags: import_v3165.z.array(TagV2Schema).default([]),
  tagCategories: import_v3165.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3165.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3165.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3165.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3165.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v15.schema.ts
var import_v3166 = require("zod/v3");
var BeyondPaperV15Schema = import_v3166.z.object({
  // Format metadata
  version: import_v3166.z.literal(15),
  format: import_v3166.z.literal("bypp"),
  // Bundle metadata
  name: import_v3166.z.string(),
  exportedAt: import_v3166.z.string(),
  bundleVersion: import_v3166.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3166.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3166.z.array(import_v3166.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3166.z.array(DialectV3Schema).default([]),
  entities: import_v3166.z.array(EntityV4Schema).default([]),
  pages: import_v3166.z.array(PageV1Schema).default([]),
  chunks: import_v3166.z.array(ChunkV11Schema).default([]),
  datasets: import_v3166.z.array(DatasetV2Schema).default([]),
  variables: import_v3166.z.array(VariableV7Schema).default([]),
  widgets: import_v3166.z.array(WidgetV9Schema).default([]),
  sheets: import_v3166.z.array(SheetV7Schema).default([]),
  dataTables: import_v3166.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3166.z.array(RandomTableV7Schema).default([]),
  tags: import_v3166.z.array(TagV2Schema).default([]),
  tagCategories: import_v3166.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3166.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3166.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3166.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3166.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v16.schema.ts
var import_v3167 = require("zod/v3");
var BeyondPaperV16Schema = import_v3167.z.object({
  // Format metadata
  version: import_v3167.z.literal(16),
  format: import_v3167.z.literal("bypp"),
  // Bundle metadata
  name: import_v3167.z.string(),
  exportedAt: import_v3167.z.string(),
  bundleVersion: import_v3167.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3167.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3167.z.array(import_v3167.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3167.z.array(DialectV3Schema).default([]),
  entities: import_v3167.z.array(EntityV4Schema).default([]),
  pages: import_v3167.z.array(PageV1Schema).default([]),
  chunks: import_v3167.z.array(ChunkV11Schema).default([]),
  datasets: import_v3167.z.array(DatasetV2Schema).default([]),
  variables: import_v3167.z.array(VariableV8Schema).default([]),
  widgets: import_v3167.z.array(WidgetV9Schema).default([]),
  sheets: import_v3167.z.array(SheetV7Schema).default([]),
  dataTables: import_v3167.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3167.z.array(RandomTableV7Schema).default([]),
  tags: import_v3167.z.array(TagV2Schema).default([]),
  tagCategories: import_v3167.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3167.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3167.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3167.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3167.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v17.schema.ts
var import_v3168 = require("zod/v3");
var BeyondPaperV17Schema = import_v3168.z.object({
  // Format metadata
  version: import_v3168.z.literal(17),
  format: import_v3168.z.literal("bypp"),
  // Bundle metadata
  name: import_v3168.z.string(),
  exportedAt: import_v3168.z.string(),
  bundleVersion: import_v3168.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3168.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3168.z.array(import_v3168.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3168.z.array(DialectV3Schema).default([]),
  entities: import_v3168.z.array(EntityV4Schema).default([]),
  pages: import_v3168.z.array(PageV1Schema).default([]),
  chunks: import_v3168.z.array(ChunkV11Schema).default([]),
  datasets: import_v3168.z.array(DatasetV2Schema).default([]),
  variables: import_v3168.z.array(VariableV8Schema).default([]),
  widgets: import_v3168.z.array(WidgetV9Schema).default([]),
  sheets: import_v3168.z.array(SheetV7Schema).default([]),
  dataTables: import_v3168.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3168.z.array(RandomTableV7Schema).default([]),
  tags: import_v3168.z.array(TagV3Schema).default([]),
  tagCategories: import_v3168.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3168.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3168.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3168.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3168.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v18.schema.ts
var import_v3169 = require("zod/v3");
var BeyondPaperV18Schema = import_v3169.z.object({
  // Format metadata
  version: import_v3169.z.literal(18),
  format: import_v3169.z.literal("bypp"),
  // Bundle metadata
  name: import_v3169.z.string(),
  exportedAt: import_v3169.z.string(),
  bundleVersion: import_v3169.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3169.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3169.z.array(import_v3169.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3169.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3169.z.array(DialectV3Schema).default([]),
  entities: import_v3169.z.array(EntityV4Schema).default([]),
  pages: import_v3169.z.array(PageV1Schema).default([]),
  chunks: import_v3169.z.array(ChunkV11Schema).default([]),
  datasets: import_v3169.z.array(DatasetV2Schema).default([]),
  variables: import_v3169.z.array(VariableV8Schema).default([]),
  widgets: import_v3169.z.array(WidgetV9Schema).default([]),
  sheets: import_v3169.z.array(SheetV7Schema).default([]),
  dataTables: import_v3169.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3169.z.array(RandomTableV7Schema).default([]),
  tags: import_v3169.z.array(TagV3Schema).default([]),
  tagCategories: import_v3169.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3169.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3169.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3169.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3169.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v19.schema.ts
var import_v3171 = require("zod/v3");

// src/models/widget.v10.schema.ts
var import_v3170 = require("zod/v3");
var WidgetEntityGridV10Schema = WidgetBaseV1Schema.extend({
  type: import_v3170.z.literal("entityGrid"),
  gapX: import_v3170.z.number().optional(),
  gapY: import_v3170.z.number().optional(),
  listOptionStyle: import_v3170.z.string().optional(),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional(),
  imageWidth: import_v3170.z.number().optional(),
  imageHeight: import_v3170.z.number().optional()
}).merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV10Schema = import_v3170.z.discriminatedUnion("type", [
  ...WidgetV9Schema.options,
  WidgetEntityGridV10Schema
]);

// src/schemas/bypp.v19.schema.ts
var BeyondPaperV19Schema = import_v3171.z.object({
  // Format metadata
  version: import_v3171.z.literal(19),
  format: import_v3171.z.literal("bypp"),
  // Bundle metadata
  name: import_v3171.z.string(),
  exportedAt: import_v3171.z.string(),
  bundleVersion: import_v3171.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3171.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3171.z.array(import_v3171.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3171.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3171.z.array(DialectV3Schema).default([]),
  entities: import_v3171.z.array(EntityV4Schema).default([]),
  pages: import_v3171.z.array(PageV1Schema).default([]),
  chunks: import_v3171.z.array(ChunkV11Schema).default([]),
  datasets: import_v3171.z.array(DatasetV2Schema).default([]),
  variables: import_v3171.z.array(VariableV9Schema).default([]),
  widgets: import_v3171.z.array(WidgetV10Schema).default([]),
  sheets: import_v3171.z.array(SheetV7Schema).default([]),
  dataTables: import_v3171.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3171.z.array(RandomTableV7Schema).default([]),
  tags: import_v3171.z.array(TagV3Schema).default([]),
  tagCategories: import_v3171.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3171.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3171.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3171.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3171.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v20.schema.ts
var import_v3174 = require("zod/v3");

// src/models/entity.v5.schema.ts
var import_v3173 = require("zod/v3");

// src/models/entity-action.v1.schema.ts
var import_v3172 = require("zod/v3");
var EntityActionV1Schema = import_v3172.z.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: import_v3172.z.number().nullable().optional(),
  type: import_v3172.z.literal("roll"),
  diceFormula: import_v3172.z.string().optional()
});

// src/models/entity.v5.schema.ts
var EntityBaseV5Schema = EntityBaseV4Schema.extend({
  actions: import_v3173.z.array(EntityActionV1Schema).default([])
});
var CharacterEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("character")
});
var CreatureEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("creature")
});
var GroupEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("group"),
  ranks: import_v3173.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v3173.z.array(EntityUidSchema).default([])
});
var PlaceEntityV5Schema = EntityBaseV5Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v3173.z.literal("place") });
var ItemEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("item")
});
var NoteEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("note")
});
var AbilityEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("ability")
});
var StoryEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("story")
});
var EventEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("event")
});
var EntityV5Schema = import_v3173.z.discriminatedUnion("type", [
  CharacterEntityV5Schema,
  CreatureEntityV5Schema,
  GroupEntityV5Schema,
  PlaceEntityV5Schema,
  ItemEntityV5Schema,
  NoteEntityV5Schema,
  AbilityEntityV5Schema,
  StoryEntityV5Schema,
  EventEntityV5Schema
]);

// src/schemas/bypp.v20.schema.ts
var BeyondPaperV20Schema = import_v3174.z.object({
  // Format metadata
  version: import_v3174.z.literal(20),
  format: import_v3174.z.literal("bypp"),
  // Bundle metadata
  name: import_v3174.z.string(),
  exportedAt: import_v3174.z.string(),
  bundleVersion: import_v3174.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3174.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3174.z.array(import_v3174.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3174.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3174.z.array(DialectV3Schema).default([]),
  entities: import_v3174.z.array(EntityV5Schema).default([]),
  pages: import_v3174.z.array(PageV1Schema).default([]),
  chunks: import_v3174.z.array(ChunkV11Schema).default([]),
  datasets: import_v3174.z.array(DatasetV2Schema).default([]),
  variables: import_v3174.z.array(VariableV9Schema).default([]),
  widgets: import_v3174.z.array(WidgetV10Schema).default([]),
  sheets: import_v3174.z.array(SheetV7Schema).default([]),
  dataTables: import_v3174.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3174.z.array(RandomTableV7Schema).default([]),
  tags: import_v3174.z.array(TagV3Schema).default([]),
  tagCategories: import_v3174.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3174.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3174.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3174.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3174.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v21.schema.ts
var import_v3175 = require("zod/v3");
var BeyondPaperV21Schema = import_v3175.z.object({
  // Format metadata
  version: import_v3175.z.literal(21),
  format: import_v3175.z.literal("bypp"),
  // Bundle metadata
  name: import_v3175.z.string(),
  exportedAt: import_v3175.z.string(),
  bundleVersion: import_v3175.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3175.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3175.z.array(import_v3175.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3175.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3175.z.array(DialectV3Schema).default([]),
  entities: import_v3175.z.array(EntityV5Schema).default([]),
  pages: import_v3175.z.array(PageV1Schema).default([]),
  chunks: import_v3175.z.array(ChunkV12Schema).default([]),
  datasets: import_v3175.z.array(DatasetV2Schema).default([]),
  variables: import_v3175.z.array(VariableV9Schema).default([]),
  widgets: import_v3175.z.array(WidgetV10Schema).default([]),
  sheets: import_v3175.z.array(SheetV7Schema).default([]),
  dataTables: import_v3175.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3175.z.array(RandomTableV7Schema).default([]),
  tags: import_v3175.z.array(TagV3Schema).default([]),
  tagCategories: import_v3175.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3175.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3175.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3175.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3175.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v22.schema.ts
var import_v3177 = require("zod/v3");

// src/models/widget.v11.schema.ts
var import_v3176 = require("zod/v3");
var WidgetV11Schema = import_v3176.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV4Schema),
  WidgetEntityGridV10Schema.merge(WithStyleV4Schema)
]);

// src/schemas/bypp.v22.schema.ts
var BeyondPaperV22Schema = import_v3177.z.object({
  // Format metadata
  version: import_v3177.z.literal(22),
  format: import_v3177.z.literal("bypp"),
  // Bundle metadata
  name: import_v3177.z.string(),
  exportedAt: import_v3177.z.string(),
  bundleVersion: import_v3177.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3177.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3177.z.array(import_v3177.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3177.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3177.z.array(DialectV3Schema).default([]),
  entities: import_v3177.z.array(EntityV5Schema).default([]),
  pages: import_v3177.z.array(PageV1Schema).default([]),
  chunks: import_v3177.z.array(ChunkV12Schema).default([]),
  datasets: import_v3177.z.array(DatasetV2Schema).default([]),
  variables: import_v3177.z.array(VariableV9Schema).default([]),
  widgets: import_v3177.z.array(WidgetV11Schema).default([]),
  sheets: import_v3177.z.array(SheetV7Schema).default([]),
  dataTables: import_v3177.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3177.z.array(RandomTableV7Schema).default([]),
  tags: import_v3177.z.array(TagV3Schema).default([]),
  tagCategories: import_v3177.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3177.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3177.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3177.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3177.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v23.schema.ts
var import_v3179 = require("zod/v3");

// src/models/widget.v12.schema.ts
var import_v3178 = require("zod/v3");
var WidgetV12Schema = import_v3178.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV5Schema),
  WidgetEntityGridV10Schema.merge(WithStyleV5Schema)
]);

// src/schemas/bypp.v23.schema.ts
var BeyondPaperV23Schema = import_v3179.z.object({
  // Format metadata
  version: import_v3179.z.literal(23),
  format: import_v3179.z.literal("bypp"),
  // Bundle metadata
  name: import_v3179.z.string(),
  exportedAt: import_v3179.z.string(),
  bundleVersion: import_v3179.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3179.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3179.z.array(import_v3179.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3179.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3179.z.array(DialectV3Schema).default([]),
  entities: import_v3179.z.array(EntityV5Schema).default([]),
  pages: import_v3179.z.array(PageV1Schema).default([]),
  chunks: import_v3179.z.array(ChunkV12Schema).default([]),
  datasets: import_v3179.z.array(DatasetV2Schema).default([]),
  variables: import_v3179.z.array(VariableV9Schema).default([]),
  widgets: import_v3179.z.array(WidgetV12Schema).default([]),
  sheets: import_v3179.z.array(SheetV7Schema).default([]),
  dataTables: import_v3179.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3179.z.array(RandomTableV7Schema).default([]),
  tags: import_v3179.z.array(TagV3Schema).default([]),
  tagCategories: import_v3179.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3179.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3179.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3179.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3179.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v24.schema.ts
var import_v3181 = require("zod/v3");

// src/models/widget.v13.schema.ts
var import_v3180 = require("zod/v3");
var WidgetV13Schema = import_v3180.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV6Schema),
  WidgetEntityGridV10Schema.merge(WithStyleV6Schema)
]);

// src/schemas/bypp.v24.schema.ts
var BeyondPaperV24Schema = import_v3181.z.object({
  // Format metadata
  version: import_v3181.z.literal(24),
  format: import_v3181.z.literal("bypp"),
  // Bundle metadata
  name: import_v3181.z.string(),
  exportedAt: import_v3181.z.string(),
  bundleVersion: import_v3181.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3181.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3181.z.array(import_v3181.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3181.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3181.z.array(DialectV3Schema).default([]),
  entities: import_v3181.z.array(EntityV5Schema).default([]),
  pages: import_v3181.z.array(PageV1Schema).default([]),
  chunks: import_v3181.z.array(ChunkV12Schema).default([]),
  datasets: import_v3181.z.array(DatasetV2Schema).default([]),
  variables: import_v3181.z.array(VariableV9Schema).default([]),
  widgets: import_v3181.z.array(WidgetV13Schema).default([]),
  sheets: import_v3181.z.array(SheetV7Schema).default([]),
  dataTables: import_v3181.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3181.z.array(RandomTableV7Schema).default([]),
  tags: import_v3181.z.array(TagV3Schema).default([]),
  tagCategories: import_v3181.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3181.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3181.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3181.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3181.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v25.schema.ts
var import_v3182 = require("zod/v3");
var BeyondPaperV25Schema = import_v3182.z.object({
  // Format metadata
  version: import_v3182.z.literal(25),
  format: import_v3182.z.literal("bypp"),
  // Bundle metadata
  name: import_v3182.z.string(),
  exportedAt: import_v3182.z.string(),
  bundleVersion: import_v3182.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3182.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3182.z.array(import_v3182.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3182.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25: a document that says nothing here is
  // painted by whatever surrounds it, which is what they all were.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3182.z.array(DialectV3Schema).default([]),
  entities: import_v3182.z.array(EntityV5Schema).default([]),
  pages: import_v3182.z.array(PageV1Schema).default([]),
  chunks: import_v3182.z.array(ChunkV12Schema).default([]),
  datasets: import_v3182.z.array(DatasetV2Schema).default([]),
  variables: import_v3182.z.array(VariableV9Schema).default([]),
  widgets: import_v3182.z.array(WidgetV13Schema).default([]),
  sheets: import_v3182.z.array(SheetV7Schema).default([]),
  dataTables: import_v3182.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3182.z.array(RandomTableV7Schema).default([]),
  tags: import_v3182.z.array(TagV3Schema).default([]),
  tagCategories: import_v3182.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3182.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3182.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3182.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3182.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v26.schema.ts
var import_v3183 = require("zod/v3");
var BeyondPaperV26Schema = import_v3183.z.object({
  // Format metadata
  version: import_v3183.z.literal(26),
  format: import_v3183.z.literal("bypp"),
  // Bundle metadata
  name: import_v3183.z.string(),
  exportedAt: import_v3183.z.string(),
  bundleVersion: import_v3183.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3183.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3183.z.array(import_v3183.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3183.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3183.z.array(DialectV3Schema).default([]),
  entities: import_v3183.z.array(EntityV6Schema).default([]),
  pages: import_v3183.z.array(PageV1Schema).default([]),
  chunks: import_v3183.z.array(ChunkV12Schema).default([]),
  datasets: import_v3183.z.array(DatasetV2Schema).default([]),
  variables: import_v3183.z.array(VariableV10Schema).default([]),
  widgets: import_v3183.z.array(WidgetV13Schema).default([]),
  sheets: import_v3183.z.array(SheetV7Schema).default([]),
  dataTables: import_v3183.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3183.z.array(RandomTableV7Schema).default([]),
  tags: import_v3183.z.array(TagV3Schema).default([]),
  tagCategories: import_v3183.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3183.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3183.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3183.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3183.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v27.schema.ts
var import_v3184 = require("zod/v3");
var BeyondPaperV27Schema = import_v3184.z.object({
  // Format metadata
  version: import_v3184.z.literal(27),
  format: import_v3184.z.literal("bypp"),
  // Bundle metadata
  name: import_v3184.z.string(),
  exportedAt: import_v3184.z.string(),
  bundleVersion: import_v3184.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3184.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3184.z.array(import_v3184.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3184.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3184.z.array(DialectV3Schema).default([]),
  entities: import_v3184.z.array(EntityV6Schema).default([]),
  pages: import_v3184.z.array(PageV1Schema).default([]),
  chunks: import_v3184.z.array(ChunkV12Schema).default([]),
  datasets: import_v3184.z.array(DatasetV2Schema).default([]),
  variables: import_v3184.z.array(VariableV11Schema).default([]),
  widgets: import_v3184.z.array(WidgetV13Schema).default([]),
  sheets: import_v3184.z.array(SheetV7Schema).default([]),
  dataTables: import_v3184.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3184.z.array(RandomTableV7Schema).default([]),
  tags: import_v3184.z.array(TagV3Schema).default([]),
  tagCategories: import_v3184.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3184.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3184.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3184.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3184.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v28.schema.ts
var import_v3186 = require("zod/v3");

// src/models/entity-spawn.v1.schema.ts
var import_v3185 = require("zod/v3");
var EntitySpawnV1Schema = import_v3185.z.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  ownerUid: EntityUidSchema.optional(),
  label: import_v3185.z.string().optional()
}).merge(WithDataV1Schema);

// src/schemas/bypp.v28.schema.ts
var BeyondPaperV28Schema = import_v3186.z.object({
  // Format metadata
  version: import_v3186.z.literal(28),
  format: import_v3186.z.literal("bypp"),
  // Bundle metadata
  name: import_v3186.z.string(),
  exportedAt: import_v3186.z.string(),
  bundleVersion: import_v3186.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3186.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3186.z.array(import_v3186.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3186.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3186.z.array(DialectV3Schema).default([]),
  entities: import_v3186.z.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3186.z.array(EntitySpawnV1Schema).default([]),
  pages: import_v3186.z.array(PageV1Schema).default([]),
  chunks: import_v3186.z.array(ChunkV12Schema).default([]),
  datasets: import_v3186.z.array(DatasetV2Schema).default([]),
  variables: import_v3186.z.array(VariableV12Schema).default([]),
  widgets: import_v3186.z.array(WidgetV13Schema).default([]),
  sheets: import_v3186.z.array(SheetV7Schema).default([]),
  dataTables: import_v3186.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3186.z.array(RandomTableV7Schema).default([]),
  tags: import_v3186.z.array(TagV3Schema).default([]),
  tagCategories: import_v3186.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3186.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3186.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3186.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3186.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v29.schema.ts
var import_v3187 = require("zod/v3");
var BeyondPaperV29Schema = import_v3187.z.object({
  // Format metadata
  version: import_v3187.z.literal(29),
  format: import_v3187.z.literal("bypp"),
  // Bundle metadata
  name: import_v3187.z.string(),
  exportedAt: import_v3187.z.string(),
  bundleVersion: import_v3187.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3187.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3187.z.array(import_v3187.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3187.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3187.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3187.z.array(DialectV3Schema).default([]),
  entities: import_v3187.z.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3187.z.array(EntitySpawnV1Schema).default([]),
  pages: import_v3187.z.array(PageV1Schema).default([]),
  chunks: import_v3187.z.array(ChunkV12Schema).default([]),
  datasets: import_v3187.z.array(DatasetV2Schema).default([]),
  variables: import_v3187.z.array(VariableV12Schema).default([]),
  widgets: import_v3187.z.array(WidgetV13Schema).default([]),
  sheets: import_v3187.z.array(SheetV7Schema).default([]),
  dataTables: import_v3187.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3187.z.array(RandomTableV7Schema).default([]),
  tags: import_v3187.z.array(TagV3Schema).default([]),
  tagCategories: import_v3187.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3187.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3187.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3187.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3187.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v30.schema.ts
var import_v3188 = require("zod/v3");
var BeyondPaperV30Schema = import_v3188.z.object({
  // Format metadata
  version: import_v3188.z.literal(30),
  format: import_v3188.z.literal("bypp"),
  // Bundle metadata
  name: import_v3188.z.string(),
  exportedAt: import_v3188.z.string(),
  bundleVersion: import_v3188.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3188.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3188.z.array(import_v3188.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3188.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3188.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3188.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3188.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3188.z.array(EntityV7Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3188.z.array(EntitySpawnV1Schema).default([]),
  pages: import_v3188.z.array(PageV1Schema).default([]),
  chunks: import_v3188.z.array(ChunkV12Schema).default([]),
  datasets: import_v3188.z.array(DatasetV3Schema).default([]),
  variables: import_v3188.z.array(VariableV12Schema).default([]),
  widgets: import_v3188.z.array(WidgetV13Schema).default([]),
  sheets: import_v3188.z.array(SheetV7Schema).default([]),
  dataTables: import_v3188.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3188.z.array(RandomTableV7Schema).default([]),
  tags: import_v3188.z.array(TagV3Schema).default([]),
  tagCategories: import_v3188.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3188.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3188.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3188.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3188.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v31.schema.ts
var import_v3189 = require("zod/v3");
var BeyondPaperV31Schema = import_v3189.z.object({
  // Format metadata
  version: import_v3189.z.literal(31),
  format: import_v3189.z.literal("bypp"),
  // Bundle metadata
  name: import_v3189.z.string(),
  exportedAt: import_v3189.z.string(),
  bundleVersion: import_v3189.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3189.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3189.z.array(import_v3189.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3189.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3189.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3189.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3189.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3189.z.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3189.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3189.z.array(PageV1Schema).default([]),
  chunks: import_v3189.z.array(ChunkV12Schema).default([]),
  datasets: import_v3189.z.array(DatasetV4Schema).default([]),
  variables: import_v3189.z.array(VariableV13Schema).default([]),
  widgets: import_v3189.z.array(WidgetV14Schema).default([]),
  sheets: import_v3189.z.array(SheetV8Schema).default([]),
  dataTables: import_v3189.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3189.z.array(RandomTableV7Schema).default([]),
  tags: import_v3189.z.array(TagV3Schema).default([]),
  tagCategories: import_v3189.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3189.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3189.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3189.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3189.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v32.schema.ts
var import_v3190 = require("zod/v3");
var BeyondPaperV32Schema = import_v3190.z.object({
  // Format metadata
  version: import_v3190.z.literal(32),
  format: import_v3190.z.literal("bypp"),
  // Bundle metadata
  name: import_v3190.z.string(),
  exportedAt: import_v3190.z.string(),
  bundleVersion: import_v3190.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3190.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3190.z.array(import_v3190.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3190.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3190.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3190.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3190.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3190.z.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3190.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3190.z.array(PageV1Schema).default([]),
  chunks: import_v3190.z.array(ChunkV12Schema).default([]),
  datasets: import_v3190.z.array(DatasetV4Schema).default([]),
  variables: import_v3190.z.array(VariableV13Schema).default([]),
  widgets: import_v3190.z.array(WidgetV15Schema).default([]),
  sheets: import_v3190.z.array(SheetV8Schema).default([]),
  dataTables: import_v3190.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3190.z.array(RandomTableV7Schema).default([]),
  tags: import_v3190.z.array(TagV3Schema).default([]),
  tagCategories: import_v3190.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3190.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3190.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3190.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3190.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v33.schema.ts
var import_v3191 = require("zod/v3");
var BeyondPaperV33Schema = import_v3191.z.object({
  // Format metadata
  version: import_v3191.z.literal(33),
  format: import_v3191.z.literal("bypp"),
  // Bundle metadata
  name: import_v3191.z.string(),
  exportedAt: import_v3191.z.string(),
  bundleVersion: import_v3191.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3191.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3191.z.array(import_v3191.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3191.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3191.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3191.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3191.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3191.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3191.z.array(EntityV9Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3191.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3191.z.array(PageV1Schema).default([]),
  chunks: import_v3191.z.array(ChunkV12Schema).default([]),
  datasets: import_v3191.z.array(DatasetV4Schema).default([]),
  variables: import_v3191.z.array(VariableV13Schema).default([]),
  widgets: import_v3191.z.array(WidgetV16Schema).default([]),
  sheets: import_v3191.z.array(SheetV9Schema).default([]),
  dataTables: import_v3191.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3191.z.array(RandomTableV7Schema).default([]),
  tags: import_v3191.z.array(TagV3Schema).default([]),
  tagCategories: import_v3191.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3191.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3191.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3191.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3191.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v34.schema.ts
var import_v3192 = require("zod/v3");
var BeyondPaperV34Schema = import_v3192.z.object({
  // Format metadata
  version: import_v3192.z.literal(34),
  format: import_v3192.z.literal("bypp"),
  // Bundle metadata
  name: import_v3192.z.string(),
  exportedAt: import_v3192.z.string(),
  bundleVersion: import_v3192.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3192.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3192.z.array(import_v3192.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3192.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3192.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3192.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3192.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3192.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3192.z.array(EntityV10Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3192.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3192.z.array(PageV1Schema).default([]),
  chunks: import_v3192.z.array(ChunkV12Schema).default([]),
  datasets: import_v3192.z.array(DatasetV4Schema).default([]),
  variables: import_v3192.z.array(VariableV13Schema).default([]),
  widgets: import_v3192.z.array(WidgetV16Schema).default([]),
  sheets: import_v3192.z.array(SheetV9Schema).default([]),
  dataTables: import_v3192.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3192.z.array(RandomTableV7Schema).default([]),
  tags: import_v3192.z.array(TagV3Schema).default([]),
  tagCategories: import_v3192.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3192.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3192.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3192.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3192.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v35.schema.ts
var import_v3193 = require("zod/v3");
var BeyondPaperV35Schema = import_v3193.z.object({
  // Format metadata
  version: import_v3193.z.literal(35),
  format: import_v3193.z.literal("bypp"),
  // Bundle metadata
  name: import_v3193.z.string(),
  exportedAt: import_v3193.z.string(),
  bundleVersion: import_v3193.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3193.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3193.z.array(import_v3193.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3193.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3193.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3193.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3193.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3193.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3193.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3193.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3193.z.array(PageV1Schema).default([]),
  chunks: import_v3193.z.array(ChunkV12Schema).default([]),
  datasets: import_v3193.z.array(DatasetV4Schema).default([]),
  variables: import_v3193.z.array(VariableV13Schema).default([]),
  widgets: import_v3193.z.array(WidgetV16Schema).default([]),
  sheets: import_v3193.z.array(SheetV9Schema).default([]),
  dataTables: import_v3193.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3193.z.array(RandomTableV7Schema).default([]),
  tags: import_v3193.z.array(TagV3Schema).default([]),
  tagCategories: import_v3193.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3193.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3193.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3193.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3193.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v36.schema.ts
var import_v3194 = require("zod/v3");
var BeyondPaperV36Schema = import_v3194.z.object({
  // Format metadata
  version: import_v3194.z.literal(36),
  format: import_v3194.z.literal("bypp"),
  // Bundle metadata
  name: import_v3194.z.string(),
  exportedAt: import_v3194.z.string(),
  bundleVersion: import_v3194.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3194.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3194.z.array(import_v3194.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3194.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3194.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3194.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3194.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3194.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3194.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3194.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3194.z.array(PageV1Schema).default([]),
  chunks: import_v3194.z.array(ChunkV12Schema).default([]),
  datasets: import_v3194.z.array(DatasetV5Schema).default([]),
  variables: import_v3194.z.array(VariableV14Schema).default([]),
  widgets: import_v3194.z.array(WidgetV17Schema).default([]),
  sheets: import_v3194.z.array(SheetV9Schema).default([]),
  dataTables: import_v3194.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3194.z.array(RandomTableV7Schema).default([]),
  tags: import_v3194.z.array(TagV3Schema).default([]),
  tagCategories: import_v3194.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3194.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3194.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3194.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3194.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v37.schema.ts
var import_v3195 = require("zod/v3");
var BeyondPaperV37Schema = import_v3195.z.object({
  // Format metadata
  version: import_v3195.z.literal(37),
  format: import_v3195.z.literal("bypp"),
  // Bundle metadata
  name: import_v3195.z.string(),
  exportedAt: import_v3195.z.string(),
  bundleVersion: import_v3195.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3195.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3195.z.array(import_v3195.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3195.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3195.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3195.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3195.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3195.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3195.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3195.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3195.z.array(PageV1Schema).default([]),
  chunks: import_v3195.z.array(ChunkV12Schema).default([]),
  datasets: import_v3195.z.array(DatasetV6Schema).default([]),
  variables: import_v3195.z.array(VariableV15Schema).default([]),
  widgets: import_v3195.z.array(WidgetV17Schema).default([]),
  sheets: import_v3195.z.array(SheetV9Schema).default([]),
  dataTables: import_v3195.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3195.z.array(RandomTableV7Schema).default([]),
  tags: import_v3195.z.array(TagV3Schema).default([]),
  tagCategories: import_v3195.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3195.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3195.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3195.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3195.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v38.schema.ts
var import_v3196 = require("zod/v3");
var BeyondPaperV38Schema = import_v3196.z.object({
  // Format metadata
  version: import_v3196.z.literal(38),
  format: import_v3196.z.literal("bypp"),
  // Bundle metadata
  name: import_v3196.z.string(),
  exportedAt: import_v3196.z.string(),
  bundleVersion: import_v3196.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3196.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3196.z.array(import_v3196.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3196.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3196.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3196.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3196.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3196.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3196.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3196.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3196.z.array(PageV1Schema).default([]),
  chunks: import_v3196.z.array(ChunkV12Schema).default([]),
  datasets: import_v3196.z.array(DatasetV7Schema).default([]),
  variables: import_v3196.z.array(VariableV16Schema).default([]),
  widgets: import_v3196.z.array(WidgetV17Schema).default([]),
  sheets: import_v3196.z.array(SheetV9Schema).default([]),
  dataTables: import_v3196.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3196.z.array(RandomTableV7Schema).default([]),
  tags: import_v3196.z.array(TagV3Schema).default([]),
  tagCategories: import_v3196.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3196.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3196.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3196.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3196.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v39.schema.ts
var import_v3197 = require("zod/v3");
var BeyondPaperV39Schema = import_v3197.z.object({
  // Format metadata
  version: import_v3197.z.literal(39),
  format: import_v3197.z.literal("bypp"),
  // Bundle metadata
  name: import_v3197.z.string(),
  exportedAt: import_v3197.z.string(),
  bundleVersion: import_v3197.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3197.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3197.z.array(import_v3197.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3197.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3197.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3197.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3197.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3197.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3197.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3197.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3197.z.array(PageV1Schema).default([]),
  chunks: import_v3197.z.array(ChunkV12Schema).default([]),
  datasets: import_v3197.z.array(DatasetV7Schema).default([]),
  variables: import_v3197.z.array(VariableV16Schema).default([]),
  widgets: import_v3197.z.array(WidgetV17Schema).default([]),
  sheets: import_v3197.z.array(SheetV9Schema).default([]),
  dataTables: import_v3197.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3197.z.array(RandomTableV7Schema).default([]),
  tags: import_v3197.z.array(TagV3Schema).default([]),
  tagCategories: import_v3197.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3197.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3197.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3197.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3197.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v40.schema.ts
var import_v3198 = require("zod/v3");
var BeyondPaperV40Schema = import_v3198.z.object({
  // Format metadata
  version: import_v3198.z.literal(40),
  format: import_v3198.z.literal("bypp"),
  // Bundle metadata
  name: import_v3198.z.string(),
  exportedAt: import_v3198.z.string(),
  bundleVersion: import_v3198.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3198.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3198.z.array(import_v3198.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3198.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3198.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3198.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3198.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3198.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3198.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3198.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3198.z.array(PageV1Schema).default([]),
  chunks: import_v3198.z.array(ChunkV12Schema).default([]),
  datasets: import_v3198.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3198.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3198.z.array(VariableV16Schema).default([]),
  widgets: import_v3198.z.array(WidgetV18Schema).default([]),
  sheets: import_v3198.z.array(SheetV9Schema).default([]),
  dataTables: import_v3198.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3198.z.array(RandomTableV7Schema).default([]),
  tags: import_v3198.z.array(TagV3Schema).default([]),
  tagCategories: import_v3198.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3198.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3198.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3198.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3198.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v41.schema.ts
var import_v3199 = require("zod/v3");
var BeyondPaperV41Schema = import_v3199.z.object({
  // Format metadata
  version: import_v3199.z.literal(41),
  format: import_v3199.z.literal("bypp"),
  // Bundle metadata
  name: import_v3199.z.string(),
  exportedAt: import_v3199.z.string(),
  bundleVersion: import_v3199.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3199.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3199.z.array(import_v3199.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3199.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3199.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3199.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3199.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3199.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3199.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3199.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3199.z.array(PageV1Schema).default([]),
  chunks: import_v3199.z.array(ChunkV12Schema).default([]),
  datasets: import_v3199.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3199.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3199.z.array(VariableV17Schema).default([]),
  widgets: import_v3199.z.array(WidgetV19Schema).default([]),
  sheets: import_v3199.z.array(SheetV9Schema).default([]),
  dataTables: import_v3199.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3199.z.array(RandomTableV7Schema).default([]),
  tags: import_v3199.z.array(TagV3Schema).default([]),
  tagCategories: import_v3199.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3199.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3199.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3199.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3199.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v42.schema.ts
var import_v3200 = require("zod/v3");
var BeyondPaperV42Schema = import_v3200.z.object({
  // Format metadata
  version: import_v3200.z.literal(42),
  format: import_v3200.z.literal("bypp"),
  // Bundle metadata
  name: import_v3200.z.string(),
  exportedAt: import_v3200.z.string(),
  bundleVersion: import_v3200.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3200.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3200.z.array(import_v3200.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3200.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3200.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3200.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3200.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3200.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3200.z.array(EntityV13Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3200.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3200.z.array(PageV1Schema).default([]),
  chunks: import_v3200.z.array(ChunkV12Schema).default([]),
  datasets: import_v3200.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3200.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3200.z.array(VariableV18Schema).default([]),
  widgets: import_v3200.z.array(WidgetV19Schema).default([]),
  sheets: import_v3200.z.array(SheetV9Schema).default([]),
  dataTables: import_v3200.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3200.z.array(RandomTableV7Schema).default([]),
  tags: import_v3200.z.array(TagV3Schema).default([]),
  tagCategories: import_v3200.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3200.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3200.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3200.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3200.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v43.schema.ts
var import_v3201 = require("zod/v3");
var BeyondPaperV43Schema = import_v3201.z.object({
  // Format metadata
  version: import_v3201.z.literal(43),
  format: import_v3201.z.literal("bypp"),
  // Bundle metadata
  name: import_v3201.z.string(),
  exportedAt: import_v3201.z.string(),
  bundleVersion: import_v3201.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3201.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3201.z.array(import_v3201.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3201.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3201.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3201.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3201.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3201.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3201.z.array(EntityV14Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3201.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3201.z.array(PageV1Schema).default([]),
  chunks: import_v3201.z.array(ChunkV12Schema).default([]),
  datasets: import_v3201.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3201.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3201.z.array(VariableV18Schema).default([]),
  widgets: import_v3201.z.array(WidgetV19Schema).default([]),
  sheets: import_v3201.z.array(SheetV9Schema).default([]),
  dataTables: import_v3201.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3201.z.array(RandomTableV7Schema).default([]),
  tags: import_v3201.z.array(TagV3Schema).default([]),
  tagCategories: import_v3201.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3201.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3201.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3201.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3201.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v44.schema.ts
var import_v3203 = require("zod/v3");

// src/models/entity.v15.schema.ts
var import_v3202 = require("zod/v3");
var actions5 = { actions: import_v3202.z.array(EntityActionV5Schema).default([]) };
var EntityBaseV15Schema = EntityBaseV13Schema.extend(actions5);
var CharacterEntityV15Schema = CharacterEntityV13Schema.extend(actions5);
var CreatureEntityV15Schema = CreatureEntityV14Schema.extend(actions5);
var GroupEntityV15Schema = GroupEntityV13Schema.extend(actions5);
var PlaceEntityV15Schema = PlaceEntityV13Schema.extend(actions5);
var ItemEntityV15Schema = ItemEntityV14Schema.extend(actions5);
var NoteEntityV15Schema = NoteEntityV13Schema.extend(actions5);
var AbilityEntityV15Schema = AbilityEntityV13Schema.extend(actions5);
var AspectEntityV15Schema = AspectEntityV14Schema.extend(actions5);
var VehicleEntityV15Schema = VehicleEntityV14Schema.extend(actions5);
var StoryEntityV15Schema = StoryEntityV13Schema.extend(actions5);
var EventEntityV15Schema = EventEntityV13Schema.extend(actions5);
var EntityV15Schema = import_v3202.z.discriminatedUnion("type", [
  CharacterEntityV15Schema,
  CreatureEntityV15Schema,
  GroupEntityV15Schema,
  PlaceEntityV15Schema,
  ItemEntityV15Schema,
  NoteEntityV15Schema,
  AbilityEntityV15Schema,
  AspectEntityV15Schema,
  VehicleEntityV15Schema,
  StoryEntityV15Schema,
  EventEntityV15Schema
]);

// src/schemas/bypp.v44.schema.ts
var BeyondPaperV44Schema = import_v3203.z.object({
  // Format metadata
  version: import_v3203.z.literal(44),
  format: import_v3203.z.literal("bypp"),
  // Bundle metadata
  name: import_v3203.z.string(),
  exportedAt: import_v3203.z.string(),
  bundleVersion: import_v3203.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3203.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3203.z.array(import_v3203.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3203.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3203.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3203.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3203.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3203.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3203.z.array(EntityV15Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3203.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3203.z.array(PageV1Schema).default([]),
  chunks: import_v3203.z.array(ChunkV12Schema).default([]),
  datasets: import_v3203.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3203.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3203.z.array(VariableV19Schema).default([]),
  widgets: import_v3203.z.array(WidgetV19Schema).default([]),
  sheets: import_v3203.z.array(SheetV9Schema).default([]),
  dataTables: import_v3203.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3203.z.array(RandomTableV7Schema).default([]),
  tags: import_v3203.z.array(TagV3Schema).default([]),
  tagCategories: import_v3203.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3203.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3203.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3203.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3203.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v45.schema.ts
var import_v3204 = require("zod/v3");
var BeyondPaperV45Schema = import_v3204.z.object({
  // Format metadata
  version: import_v3204.z.literal(45),
  format: import_v3204.z.literal("bypp"),
  // Bundle metadata
  name: import_v3204.z.string(),
  exportedAt: import_v3204.z.string(),
  bundleVersion: import_v3204.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3204.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3204.z.array(import_v3204.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3204.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3204.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3204.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3204.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3204.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3204.z.array(EntityV16Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3204.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3204.z.array(PageV1Schema).default([]),
  chunks: import_v3204.z.array(ChunkV12Schema).default([]),
  datasets: import_v3204.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3204.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3204.z.array(VariableV20Schema).default([]),
  widgets: import_v3204.z.array(WidgetV19Schema).default([]),
  sheets: import_v3204.z.array(SheetV9Schema).default([]),
  dataTables: import_v3204.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3204.z.array(RandomTableV7Schema).default([]),
  tags: import_v3204.z.array(TagV3Schema).default([]),
  tagCategories: import_v3204.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3204.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3204.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3204.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3204.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v46.schema.ts
var import_v3205 = require("zod/v3");
var BeyondPaperV46Schema = import_v3205.z.object({
  // Format metadata
  version: import_v3205.z.literal(46),
  format: import_v3205.z.literal("bypp"),
  // Bundle metadata
  name: import_v3205.z.string(),
  exportedAt: import_v3205.z.string(),
  bundleVersion: import_v3205.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3205.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3205.z.array(import_v3205.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3205.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3205.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3205.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3205.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3205.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3205.z.array(EntityV16Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3205.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3205.z.array(PageV1Schema).default([]),
  chunks: import_v3205.z.array(ChunkV46Schema).default([]),
  datasets: import_v3205.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3205.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3205.z.array(VariableV20Schema).default([]),
  widgets: import_v3205.z.array(WidgetV46Schema).default([]),
  sheets: import_v3205.z.array(SheetV9Schema).default([]),
  dataTables: import_v3205.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3205.z.array(RandomTableV7Schema).default([]),
  tags: import_v3205.z.array(TagV3Schema).default([]),
  tagCategories: import_v3205.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3205.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3205.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3205.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3205.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v47.schema.ts
var import_v3206 = require("zod/v3");
var BeyondPaperV47Schema = import_v3206.z.object({
  // Format metadata
  version: import_v3206.z.literal(47),
  format: import_v3206.z.literal("bypp"),
  // Bundle metadata
  name: import_v3206.z.string(),
  exportedAt: import_v3206.z.string(),
  bundleVersion: import_v3206.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3206.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3206.z.array(import_v3206.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3206.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3206.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3206.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3206.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3206.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3206.z.array(EntityV17Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3206.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3206.z.array(PageV1Schema).default([]),
  chunks: import_v3206.z.array(ChunkV46Schema).default([]),
  datasets: import_v3206.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3206.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3206.z.array(VariableV20Schema).default([]),
  widgets: import_v3206.z.array(WidgetV46Schema).default([]),
  sheets: import_v3206.z.array(SheetV9Schema).default([]),
  dataTables: import_v3206.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3206.z.array(RandomTableV7Schema).default([]),
  tags: import_v3206.z.array(TagV3Schema).default([]),
  tagCategories: import_v3206.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3206.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3206.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3206.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3206.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v48.schema.ts
var import_v3207 = require("zod/v3");
var BeyondPaperV48Schema = import_v3207.z.object({
  // Format metadata
  version: import_v3207.z.literal(48),
  format: import_v3207.z.literal("bypp"),
  // Bundle metadata
  name: import_v3207.z.string(),
  exportedAt: import_v3207.z.string(),
  bundleVersion: import_v3207.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3207.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3207.z.array(import_v3207.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3207.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3207.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3207.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3207.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3207.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3207.z.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3207.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3207.z.array(PageV1Schema).default([]),
  chunks: import_v3207.z.array(ChunkV46Schema).default([]),
  datasets: import_v3207.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3207.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3207.z.array(VariableV21Schema).default([]),
  widgets: import_v3207.z.array(WidgetV46Schema).default([]),
  sheets: import_v3207.z.array(SheetV9Schema).default([]),
  dataTables: import_v3207.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3207.z.array(RandomTableV48Schema).default([]),
  tags: import_v3207.z.array(TagV3Schema).default([]),
  tagCategories: import_v3207.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3207.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3207.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3207.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3207.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v49.schema.ts
var import_v3208 = require("zod/v3");
var BeyondPaperV49Schema = import_v3208.z.object({
  // Format metadata
  version: import_v3208.z.literal(49),
  format: import_v3208.z.literal("bypp"),
  // Bundle metadata
  name: import_v3208.z.string(),
  exportedAt: import_v3208.z.string(),
  bundleVersion: import_v3208.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3208.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3208.z.array(import_v3208.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3208.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3208.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3208.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3208.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3208.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3208.z.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3208.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3208.z.array(PageV1Schema).default([]),
  chunks: import_v3208.z.array(ChunkV49Schema).default([]),
  datasets: import_v3208.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3208.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3208.z.array(VariableV21Schema).default([]),
  widgets: import_v3208.z.array(WidgetV46Schema).default([]),
  sheets: import_v3208.z.array(SheetV9Schema).default([]),
  dataTables: import_v3208.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3208.z.array(RandomTableV48Schema).default([]),
  tags: import_v3208.z.array(TagV3Schema).default([]),
  tagCategories: import_v3208.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3208.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3208.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3208.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3208.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v50.schema.ts
var import_v3209 = require("zod/v3");
var BeyondPaperV50Schema = import_v3209.z.object({
  // Format metadata
  version: import_v3209.z.literal(50),
  format: import_v3209.z.literal("bypp"),
  // Bundle metadata
  name: import_v3209.z.string(),
  exportedAt: import_v3209.z.string(),
  bundleVersion: import_v3209.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3209.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3209.z.array(import_v3209.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3209.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3209.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3209.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3209.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3209.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3209.z.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3209.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3209.z.array(PageV1Schema).default([]),
  chunks: import_v3209.z.array(ChunkV49Schema).default([]),
  datasets: import_v3209.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3209.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3209.z.array(VariableV22Schema).default([]),
  widgets: import_v3209.z.array(WidgetV46Schema).default([]),
  sheets: import_v3209.z.array(SheetV9Schema).default([]),
  dataTables: import_v3209.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3209.z.array(RandomTableV48Schema).default([]),
  tags: import_v3209.z.array(TagV3Schema).default([]),
  tagCategories: import_v3209.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3209.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3209.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3209.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3209.z.array(AssetV4Schema).default([])
});

// src/migrations/v1-to-v2.ts
var v1ToV2 = (v1) => ({
  ...v1,
  version: 2,
  sheets: [],
  dataTables: []
});

// src/migrations/v2-to-v1.ts
var v2ToV1 = (v2) => {
  const { sheets, dataTables, variables, ...rest } = v2;
  void sheets;
  void dataTables;
  return {
    ...rest,
    version: 1,
    variables: variables.filter(
      (v) => v.type !== "dataTableRef" && v.type !== "dataTableLookup"
    )
  };
};

// src/migrations/v2-to-v3.ts
var v2ToV3 = (v2) => ({
  ...v2,
  version: 3,
  license: "ARR",
  licenseVersion: "4.0",
  attribution: { authorName: "Unknown" }
});

// src/migrations/v3-to-v2.ts
var v3ToV2 = (v3) => {
  const {
    license,
    licenseVersion,
    attribution,
    parentAttribution,
    creatorLinks,
    ...rest
  } = v3;
  void license;
  void licenseVersion;
  void attribution;
  void parentAttribution;
  void creatorLinks;
  return { ...rest, version: 2 };
};

// src/migrations/v3-to-v4.ts
var v3ToV4 = (v3) => {
  const {
    parentAttribution,
    sceneMaps,
    scenes,
    ...rest
  } = v3;
  const v4ParentAttribution = parentAttribution ? {
    bundleName: parentAttribution.artifactName,
    authorName: parentAttribution.authorName,
    license: parentAttribution.license,
    ...parentAttribution.sourceUrl !== void 0 ? { sourceUrl: parentAttribution.sourceUrl } : {}
  } : void 0;
  const v4SceneMaps = sceneMaps.map((sm) => {
    if (sm.type === "dd2vtt") {
      const { type: _type, ...withoutType } = sm;
      void _type;
      return { ...withoutType, type: "customImage", sourceFormat: "dd2vtt" };
    }
    return sm;
  });
  const v4Scenes = scenes.map((s) => {
    const { weather: _w, gameMode: _g, ...sceneRest } = s;
    void _w;
    void _g;
    return sceneRest;
  });
  return {
    ...rest,
    version: 4,
    ...v4ParentAttribution ? { parentAttribution: v4ParentAttribution } : {},
    sceneMaps: v4SceneMaps,
    scenes: v4Scenes
  };
};

// src/migrations/v4-to-v3.ts
var v4ToV3 = (v4) => {
  const { parentAttribution, sceneMaps, scenes, ...rest } = v4;
  const v3ParentAttribution = parentAttribution ? {
    artifactName: parentAttribution.bundleName,
    authorName: parentAttribution.authorName,
    license: parentAttribution.license,
    ...parentAttribution.sourceUrl !== void 0 ? { sourceUrl: parentAttribution.sourceUrl } : {}
  } : void 0;
  const v3SceneMaps = sceneMaps.map((sm) => {
    if (sm.type === "customImage" && sm.sourceFormat === "dd2vtt") {
      const { sourceFormat: _sf2, type: _t, ...withoutAnnotations } = sm;
      void _sf2;
      void _t;
      return { ...withoutAnnotations, type: "dd2vtt" };
    }
    const { sourceFormat: _sf, ...withoutAnnotation } = sm;
    void _sf;
    return withoutAnnotation;
  });
  return {
    ...rest,
    version: 3,
    ...v3ParentAttribution ? { parentAttribution: v3ParentAttribution } : {},
    sceneMaps: v3SceneMaps,
    scenes
  };
};

// src/migrations/v4-to-v5.ts
var v4ToV5 = (v4) => ({
  ...v4,
  version: 5
});

// src/migrations/v5-to-v4.ts
var v5ToV4 = (v5) => {
  const { widgets, sheets, variables, ...rest } = v5;
  const droppedWidgetUids = new Set(
    widgets.filter((w) => w.type === "entityImage").map((w) => w.uid)
  );
  const v4Widgets = widgets.filter((w) => w.type !== "entityImage");
  const v4Sheets = sheets.map((sheet) => ({
    ...sheet,
    widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgetUids.has(uid))
  }));
  const v4Variables = variables.filter((v) => v.type !== "image");
  return {
    ...rest,
    version: 4,
    widgets: v4Widgets,
    sheets: v4Sheets,
    variables: v4Variables
  };
};

// src/migrations/v5-to-v6.ts
var v5ToV6 = (v5) => ({
  ...v5,
  version: 6
});

// src/migrations/v6-to-v5.ts
var v6ToV5 = (v6) => {
  const { variables, ...rest } = v6;
  const v5Variables = variables.filter(
    (v) => v.type !== "dataTableDirectLookup"
  );
  return {
    ...rest,
    version: 5,
    variables: v5Variables
  };
};

// src/migrations/v6-to-v7.ts
var v6ToV7 = (v6) => ({
  ...v6,
  version: 7,
  randomTables: v6.randomTables.map((table) => ({
    ...table,
    rows: table.rows.map(({ randomTableUid, ...row }) => ({
      ...row,
      ...randomTableUid ? { randomTableRefs: { $1: randomTableUid } } : {}
    }))
  }))
});

// src/migrations/v7-to-v6.ts
var v7ToV6 = (v7) => ({
  ...v7,
  version: 6,
  randomTables: v7.randomTables.map(
    ({ diceFormula: _diceFormula, ...table }) => ({
      ...table,
      rows: table.rows.map(({ randomTableRefs, ...row }) => {
        const firstUid = randomTableRefs ? Object.values(randomTableRefs)[0] : void 0;
        return {
          ...row,
          ...firstUid ? { randomTableUid: firstUid } : {}
        };
      })
    })
  )
});

// src/migrations/v7-to-v8.ts
var v7ToV8 = (v7) => ({
  ...v7,
  version: 8
});

// src/migrations/v8-to-v7.ts
var v8ToV7 = (v8) => ({
  ...v8,
  version: 7,
  widgets: v8.widgets.map((widget) => {
    if (!widget.style) {
      return widget;
    }
    const {
      borderWidth: _bw,
      borderStyle: _bs,
      borderColor: _bc,
      borderRadius: _br,
      background: _bg,
      ...style
    } = widget.style;
    return { ...widget, style };
  }),
  sheets: v8.sheets.map(({ styles: _styles, ...sheet }) => sheet)
});

// src/migrations/v8-to-v9.ts
var v8ToV9 = (v8) => ({
  ...v8,
  version: 9
});

// src/migrations/v9-to-v8.ts
var v9ToV8 = (v9) => {
  const { widgets, sheets, variables, ...rest } = v9;
  const droppedWidgetUids = new Set(
    widgets.filter((w) => w.type === "wheel").map((w) => w.uid)
  );
  const v8Widgets = widgets.filter((w) => w.type !== "wheel").map((widget) => ({ ...widget, style: stripRotation(widget.style) }));
  const v8Sheets = sheets.map((sheet) => ({
    ...sheet,
    widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgetUids.has(uid)),
    styles: sheet.styles ? Object.fromEntries(
      Object.entries(sheet.styles).map(([target, style]) => [
        target,
        stripRotation(style)
      ])
    ) : sheet.styles
  }));
  const v8Variables = variables.map((variable) => {
    if (variable.type !== "number") {
      return variable;
    }
    const { min: _min, max: _max, step: _step, ...rest2 } = variable;
    return rest2;
  });
  return {
    ...rest,
    version: 8,
    widgets: v8Widgets,
    sheets: v8Sheets,
    variables: v8Variables
  };
};
var stripRotation = (style) => {
  if (!style) {
    return style;
  }
  const { rotation: _rotation, ...rest } = style;
  return rest;
};

// src/migrations/v9-to-v10.ts
var v9ToV10 = (v9) => ({
  ...v9,
  version: 10
});

// src/migrations/v10-to-v9.ts
var v10ToV9 = (v10) => ({
  ...v10,
  version: 9,
  sheets: v10.sheets.map(stripDimensions),
  entities: v10.entities.map(stripDimensions),
  sceneMaps: v10.sceneMaps.map(stripDimensions),
  sceneBackgrounds: v10.sceneBackgrounds.map(stripDimensions)
});
var stripDimensions = (item2) => {
  if (!("dimensions" in item2)) {
    return item2;
  }
  const { dimensions: _dimensions, ...rest } = item2;
  return rest;
};

// src/migrations/v10-to-v11.ts
var v10ToV11 = (v10) => {
  const textChunkUids = new Set(
    v10.chunks.filter((c) => c.type === "text").map((c) => c.uid)
  );
  const proxyToTarget = /* @__PURE__ */ new Map();
  const targetToEntity = /* @__PURE__ */ new Map();
  for (const chunk of v10.chunks) {
    if (chunk.type !== "textProxy") {
      continue;
    }
    if (!textChunkUids.has(chunk.chunkUid)) {
      continue;
    }
    proxyToTarget.set(chunk.uid, chunk.chunkUid);
    if (!targetToEntity.has(chunk.chunkUid)) {
      targetToEntity.set(chunk.chunkUid, chunk.entityUid);
    }
  }
  const chunks = v10.chunks.filter((chunk) => chunk.type !== "textProxy").map((chunk) => {
    const wrappedInEntityUid = targetToEntity.get(chunk.uid);
    if (!wrappedInEntityUid) {
      return chunk;
    }
    return { ...chunk, wrappedInEntityUid };
  });
  const survivingUids = new Set(chunks.map((c) => c.uid));
  const pages = v10.pages.map((page) => {
    if (page.type !== "standard") {
      return page;
    }
    const seen = /* @__PURE__ */ new Set();
    const chunksOrder = [];
    for (const uid of page.chunksOrder) {
      const resolved = proxyToTarget.get(uid) ?? uid;
      if (!survivingUids.has(resolved) || seen.has(resolved)) {
        continue;
      }
      seen.add(resolved);
      chunksOrder.push(resolved);
    }
    return { ...page, chunksOrder };
  });
  return {
    ...v10,
    version: 11,
    chunks,
    pages
  };
};

// src/migrations/v11-to-v10.ts
var v11ToV10 = (v11) => ({
  ...v11,
  version: 10,
  chunks: v11.chunks.map(stripWrappedInEntityUid)
});
var stripWrappedInEntityUid = (chunk) => {
  if (!("wrappedInEntityUid" in chunk)) {
    return chunk;
  }
  const { wrappedInEntityUid: _wrappedInEntityUid, ...rest } = chunk;
  return rest;
};

// src/migrations/v11-to-v12.ts
var v11ToV12 = (v11) => ({
  ...v11,
  version: 12
});

// src/migrations/v12-to-v11.ts
var v12ToV11 = (v12) => {
  const { widgets, sheets, ...rest } = v12;
  const droppedWidgetUids = new Set(
    widgets.filter((w) => w.type === "actionRoll").map((w) => w.uid)
  );
  const v11Widgets = widgets.filter((w) => w.type !== "actionRoll").map((widget) => {
    const { actionsVariablesUids: _actionsVariablesUids, ...widgetRest } = widget;
    return widgetRest;
  });
  const v11Sheets = sheets.map((sheet) => ({
    ...sheet,
    widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgetUids.has(uid))
  }));
  return {
    ...rest,
    version: 11,
    widgets: v11Widgets,
    sheets: v11Sheets
  };
};

// src/migrations/v12-to-v13.ts
var v12ToV13 = (v12) => ({
  ...v12,
  version: 13
});

// src/migrations/v13-to-v12.ts
var v13ToV12 = (v13) => ({
  ...v13,
  version: 12,
  assets: v13.assets.map(stripCredit),
  entities: v13.entities.map(stripCredit),
  sceneMaps: v13.sceneMaps.map(stripCredit),
  sceneBackgrounds: v13.sceneBackgrounds.map(stripCredit),
  sheets: v13.sheets.map(stripCredit),
  widgets: v13.widgets.map(stripCredit)
});
var stripCredit = (item2) => {
  if (!("credit" in item2)) {
    return item2;
  }
  const { credit: _credit, ...rest } = item2;
  return rest;
};

// src/migrations/v13-to-v14.ts
var v13ToV14 = (v13) => ({
  ...v13,
  version: 14
});

// src/migrations/v14-to-v13.ts
var v14ToV13 = (v14) => {
  const { image: _image, ...rest } = v14;
  return {
    ...rest,
    version: 13
  };
};

// src/migrations/v14-to-v15.ts
var v14ToV15 = (v14) => ({
  ...v14,
  version: 15,
  dialects: v14.dialects.map(({ font, ...rest }) => ({
    ...rest,
    fontFamily: font.fontFamily
  }))
});

// src/migrations/v15-to-v14.ts
var LEGACY_FONT_BASE_URL = "https://harpy.gg/assets/fonts";
var v15ToV14 = (v15) => ({
  ...v15,
  version: 14,
  dialects: v15.dialects.flatMap(
    ({ fontFamily, ...rest }) => fontFamily === void 0 ? [] : [
      {
        ...rest,
        font: {
          fontFamily,
          fontUrl: `${LEGACY_FONT_BASE_URL}/${fontFamily}.woff2`
        }
      }
    ]
  )
});

// src/migrations/v15-to-v16.ts
var v15ToV16 = (v15) => ({
  ...v15,
  version: 16
});

// src/migrations/v16-to-v15.ts
var v16ToV15 = (v16) => ({
  ...v16,
  version: 15,
  variables: v16.variables.map(({ icon: _icon, ...rest }) => rest)
});

// src/migrations/v16-to-v17.ts
var v16ToV17 = (v16) => ({
  ...v16,
  version: 17
});

// src/migrations/v17-to-v16.ts
var v17ToV16 = (v17) => ({
  ...v17,
  version: 16,
  tags: v17.tags.map(({ icon: _icon, ...rest }) => rest),
  tagCategories: v17.tagCategories.map(({ icon: _icon, ...rest }) => rest)
});

// src/migrations/v17-to-v18.ts
var v17ToV18 = (v17) => ({
  ...v17,
  version: 18,
  requires: []
});

// src/migrations/v18-to-v17.ts
var v18ToV17 = ({
  requires: _requires,
  ...v18
}) => ({
  ...v18,
  version: 17
});

// src/migrations/v18-to-v19.ts
var v18ToV19 = (v18) => ({
  ...v18,
  version: 19
});

// src/migrations/v19-to-v18.ts
var v19ToV18 = (v19) => {
  const droppedVariables = new Set(
    v19.variables.filter((v) => v.type === "entityRef" || v.type === "entityLookup").map((v) => v.uid)
  );
  const droppedWidgets = new Set(
    v19.widgets.filter((w) => w.type === "entityGrid").map((w) => w.uid)
  );
  return {
    ...v19,
    version: 18,
    variables: v19.variables.filter((v) => !droppedVariables.has(v.uid)),
    widgets: v19.widgets.flatMap((w) => {
      if (w.type === "entityGrid") {
        return [];
      }
      if (w.variableUid && droppedVariables.has(w.variableUid)) {
        const { variableUid: _variableUid, ...unbound } = w;
        return [unbound];
      }
      return [w];
    }),
    sheets: v19.sheets.map((sheet) => ({
      ...sheet,
      widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgets.has(uid))
    })),
    entities: v19.entities.map((entity) => {
      if (!entity.data) {
        return entity;
      }
      const data = Object.fromEntries(
        Object.entries(entity.data).filter(
          ([uid]) => !droppedVariables.has(uid)
        )
      );
      return Object.keys(data).length > 0 ? { ...entity, data } : (({ data: _data, ...rest }) => rest)(entity);
    })
  };
};

// src/migrations/v19-to-v20.ts
var v19ToV20 = (v19) => ({
  ...v19,
  version: 20,
  entities: v19.entities.map((entity) => ({ ...entity, actions: [] }))
});

// src/migrations/v20-to-v19.ts
var v20ToV19 = (v20) => ({
  ...v20,
  version: 19,
  entities: v20.entities.map(({ actions: _actions, ...entity }) => entity)
});

// src/migrations/v20-to-v21.ts
var v20ToV21 = (v20) => ({
  ...v20,
  version: 21
});

// src/migrations/v21-to-v20.ts
var escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var toText = (chunk) => chunk.type === "markdown" ? {
  ...chunk,
  type: "text",
  content: `<pre>${escapeHtml(chunk.content)}</pre>`
} : chunk;
var v21ToV20 = (v21) => ({
  ...v21,
  version: 20,
  chunks: v21.chunks.map(toText)
});

// src/migrations/v21-to-v22.ts
var v21ToV22 = (v21) => ({
  ...v21,
  version: 22
});

// src/migrations/v22-to-v21.ts
var dropEmphasis = (widget) => {
  if (!widget.style) {
    return widget;
  }
  const { fontWeight, fontStyle, ...style } = widget.style;
  return { ...widget, style };
};
var v22ToV21 = (v22) => ({
  ...v22,
  version: 21,
  widgets: v22.widgets.map(dropEmphasis)
});

// src/migrations/v22-to-v23.ts
var v22ToV23 = (v22) => ({
  ...v22,
  version: 23
});

// src/migrations/v23-to-v22.ts
var dropFlowStyle = (widget) => {
  if (!widget.style) {
    return widget;
  }
  const {
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    backgroundColor,
    textDecoration,
    backgroundRepeat,
    ...style
  } = widget.style;
  return { ...widget, style };
};
var v23ToV22 = (v23) => ({
  ...v23,
  version: 22,
  widgets: v23.widgets.map(dropFlowStyle)
});

// src/migrations/v23-to-v24.ts
function narrowSides(edges) {
  const [top, right, bottom, left] = edges;
  if (top === void 0 || right === void 0 || bottom === void 0 || left === void 0) {
    return void 0;
  }
  if (top === right && right === bottom && bottom === left) {
    return top;
  }
  if (top === bottom && right === left) {
    return [top, right];
  }
  return [top, right, bottom, left];
}
function foldMargin(style) {
  const sides = narrowSides([
    style.marginTop,
    style.marginRight,
    style.marginBottom,
    style.marginLeft
  ]);
  if (sides === void 0) {
    return style;
  }
  const { marginTop, marginRight, marginBottom, marginLeft, ...rest } = style;
  return { ...rest, margin: sides };
}
function foldPadding(style) {
  const sides = narrowSides([
    style.paddingTop,
    style.paddingRight,
    style.paddingBottom,
    style.paddingLeft
  ]);
  if (sides === void 0) {
    return style;
  }
  const { paddingTop, paddingRight, paddingBottom, paddingLeft, ...rest } = style;
  return { ...rest, padding: sides };
}
function foldSides(widget) {
  if (!widget.style) {
    return widget;
  }
  return { ...widget, style: foldPadding(foldMargin(widget.style)) };
}
var v23ToV24 = (v23) => ({
  ...v23,
  version: 24,
  widgets: v23.widgets.map(foldSides)
});

// src/migrations/v24-to-v23.ts
function resolveSides(sides) {
  if (sides === void 0) {
    return void 0;
  }
  if (typeof sides === "number") {
    return [sides, sides, sides, sides];
  }
  const [first, second, third, fourth] = sides;
  if (sides.length === 2 && first !== void 0 && second !== void 0) {
    return [first, second, first, second];
  }
  if (sides.length === 4 && first !== void 0 && second !== void 0 && third !== void 0 && fourth !== void 0) {
    return [first, second, third, fourth];
  }
  return void 0;
}
function collapseBorderWidth(borderWidth) {
  if (borderWidth === void 0 || typeof borderWidth === "number") {
    return borderWidth;
  }
  const edges = resolveSides(borderWidth);
  if (!edges) {
    return void 0;
  }
  const [top, right, bottom, left] = edges;
  return top === right && right === bottom && bottom === left ? top : void 0;
}
function expandSides(widget) {
  const styleV24 = widget.style;
  if (!styleV24) {
    return { ...widget, style: styleV24 };
  }
  const { margin, padding, borderWidth, ...rest } = styleV24;
  const marginEdges = resolveSides(margin);
  const paddingEdges = resolveSides(padding);
  const width = collapseBorderWidth(borderWidth);
  const style = {
    ...rest,
    ...marginEdges && {
      marginTop: marginEdges[0],
      marginRight: marginEdges[1],
      marginBottom: marginEdges[2],
      marginLeft: marginEdges[3]
    },
    ...paddingEdges && {
      paddingTop: paddingEdges[0],
      paddingRight: paddingEdges[1],
      paddingBottom: paddingEdges[2],
      paddingLeft: paddingEdges[3]
    },
    ...width !== void 0 && { borderWidth: width }
  };
  return { ...widget, style };
}
var v24ToV23 = (v24) => ({
  ...v24,
  version: 23,
  widgets: v24.widgets.map(expandSides)
});

// src/migrations/v24-to-v25.ts
var v24ToV25 = (v24) => ({
  ...v24,
  version: 25
});

// src/migrations/v25-to-v24.ts
var v25ToV24 = ({
  theme: _theme,
  ...v25
}) => ({
  ...v25,
  version: 24
});

// src/migrations/v25-to-v26.ts
var v25ToV26 = (v25) => ({
  ...v25,
  version: 26
});

// src/migrations/v26-to-v25.ts
var firstFormula = (rolls) => rolls && rolls.length > 0 ? { diceFormula: rolls[0].diceFormula } : {};
var v26ToV25 = (v26) => ({
  ...v26,
  version: 25,
  variables: v26.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { rolls, updates: _updates, log: _log, ...roll } = variable;
    return { ...roll, ...firstFormula(rolls) };
  }),
  entities: v26.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(
      ({ rolls, updates: _updates, log: _log, ...action }) => ({
        ...action,
        ...firstFormula(rolls)
      })
    )
  }))
});

// src/migrations/v26-to-v27.ts
var translatable = ({
  label,
  ...option
}) => ({
  ...option,
  label: { en: label }
});
var v26ToV27 = (v26) => ({
  ...v26,
  version: 27,
  variables: v26.variables.map((variable) => {
    const label = variable.label === void 0 ? void 0 : { en: variable.label };
    return variable.type === "choice" ? { ...variable, label, options: variable.options?.map(translatable) } : { ...variable, label };
  }),
  dataTables: v26.dataTables.map((table) => ({
    ...table,
    columns: table.columns.map(
      (column) => column.type === "choice" ? { ...column, options: column.options?.map(translatable) } : column
    )
  }))
});

// src/migrations/v27-to-v26.ts
var oneLanguage = (label) => label.en || Object.values(label).find((value) => value.length > 0);
var flat = ({ label, ...option }) => ({
  ...option,
  label: oneLanguage(label) ?? ""
});
var v27ToV26 = (v27) => ({
  ...v27,
  version: 26,
  variables: v27.variables.map((variable) => {
    const label = variable.label && oneLanguage(variable.label);
    return variable.type === "choice" ? { ...variable, label, options: variable.options?.map(flat) } : { ...variable, label };
  }),
  dataTables: v27.dataTables.map((table) => ({
    ...table,
    columns: table.columns.map(
      (column) => column.type === "choice" ? { ...column, options: column.options?.map(flat) } : column
    )
  }))
});

// src/migrations/v27-to-v28.ts
var v27ToV28 = (v27) => ({
  ...v27,
  version: 28,
  entitySpawns: []
});

// src/migrations/v28-to-v27.ts
var v28ToV27 = (v28) => {
  const spawnRefs = new Set(
    v28.variables.filter((v) => v.type === "entitySpawnRef").map((v) => v.uid)
  );
  const droppedVariables = /* @__PURE__ */ new Set([
    ...spawnRefs,
    ...v28.variables.filter(
      (v) => v.type === "entityLookup" && v.sourceVariableUid !== void 0 && spawnRefs.has(v.sourceVariableUid)
    ).map((v) => v.uid)
  ]);
  const { entitySpawns: _entitySpawns, ...rest } = v28;
  return {
    ...rest,
    version: 27,
    variables: v28.variables.flatMap(
      (v) => v.type === "entitySpawnRef" || droppedVariables.has(v.uid) ? [] : [v]
    ),
    widgets: v28.widgets.map((w) => {
      if (w.variableUid && droppedVariables.has(w.variableUid)) {
        const { variableUid: _variableUid, ...unbound } = w;
        return unbound;
      }
      return w;
    }),
    entities: v28.entities.map((entity) => {
      if (!entity.data) {
        return entity;
      }
      const data = Object.fromEntries(
        Object.entries(entity.data).filter(
          ([uid]) => !droppedVariables.has(uid)
        )
      );
      return Object.keys(data).length > 0 ? { ...entity, data } : (({ data: _data, ...rest2 }) => rest2)(entity);
    })
  };
};

// src/migrations/v28-to-v29.ts
var v28ToV29 = (v28) => ({
  ...v28,
  version: 29,
  credits: []
});

// src/migrations/v29-to-v28.ts
var v29ToV28 = (v29) => {
  const { credits: _credits, ...rest } = v29;
  return { ...rest, version: 28 };
};

// src/migrations/v29-to-v30.ts
var v29ToV30 = (v29) => ({
  ...v29,
  version: 30,
  entitySubtypes: [],
  datasets: v29.datasets.map((dataset) => ({
    ...dataset,
    targetsSubtypes: []
  }))
});

// src/migrations/v30-to-v29.ts
var v30ToV29 = (v30) => {
  const { entitySubtypes, ...rest } = v30;
  const baseOf = new Map(
    entitySubtypes.map((subtype) => [subtype.uid, subtype.baseType])
  );
  return {
    ...rest,
    version: 29,
    entities: v30.entities.map(({ subtypeUid: _subtypeUid, ...entity }) => entity),
    datasets: v30.datasets.map(({ targetsSubtypes, ...dataset }) => {
      const bases = targetsSubtypes.flatMap((uid) => baseOf.get(uid) ?? []);
      return {
        ...dataset,
        targets: [.../* @__PURE__ */ new Set([...dataset.targets, ...bases])]
      };
    }),
    variables: v30.variables.map(
      (variable) => (variable.type === "entityRef" || variable.type === "entitySpawnRef") && variable.targetsTypes ? {
        ...variable,
        targetsTypes: [
          ...new Set(
            variable.targetsTypes.map((ref) => baseOf.get(ref) ?? ref)
          )
        ]
      } : variable
    )
  };
};

// src/migrations/v30-to-v31.ts
var v30ToV31 = (v30) => ({
  ...v30,
  version: 31,
  entities: v30.entities.map((entity) => ({ ...entity, modes: [] })),
  entitySpawns: v30.entitySpawns.map(
    ({ ownerUid, ...spawn }) => ownerUid ? { ...spawn, owner: { kind: "entity", uid: ownerUid } } : spawn
  ),
  widgets: v30.widgets.map((widget) => {
    if (widget.type !== "entityGrid") {
      return widget;
    }
    const {
      listOptionStyle: _listOptionStyle,
      formatSlug: _formatSlug,
      objectFit: _objectFit,
      imageHeight: _imageHeight,
      ...grid
    } = widget;
    return grid;
  })
});

// src/migrations/v31-to-v30.ts
var v31ToV30 = (v31) => {
  const ownerOf = new Map(
    v31.entitySpawns.map((spawn) => [spawn.uid, spawn.owner])
  );
  function entityBearing(owner) {
    const seen = /* @__PURE__ */ new Set();
    let current = owner;
    while (current?.kind === "spawn" && !seen.has(current.uid)) {
      seen.add(current.uid);
      current = ownerOf.get(current.uid);
    }
    return current?.kind === "entity" ? current.uid : void 0;
  }
  return {
    ...v31,
    version: 30,
    entities: v31.entities.map(
      ({
        modes: _modes,
        stackOrder: _stackOrder,
        item: _item,
        synonyms: _synonyms,
        shortcutRows: _shortcutRows,
        ...entity
      }) => ({
        ...entity,
        actions: entity.actions.map((action) => ({ ...action, type: "roll" }))
      })
    ),
    entitySpawns: v31.entitySpawns.map(
      ({ owner, activeModes: _activeModes, stackOrder: _stackOrder, ...spawn }) => {
        const ownerUid = entityBearing(owner);
        return ownerUid ? { ...spawn, ownerUid } : spawn;
      }
    ),
    variables: v31.variables.map((variable) => {
      if (variable.type !== "number") {
        return variable;
      }
      const { maxVariable: _maxVariable, ...number } = variable;
      return number;
    }),
    sheets: v31.sheets.map(({ height: _height, ...sheet }) => sheet),
    datasets: v31.datasets.map(
      ({ icon: _icon, adminOnly: _adminOnly, ...dataset }) => dataset
    )
  };
};

// src/migrations/v31-to-v32.ts
var v31ToV32 = (v31) => ({
  ...v31,
  version: 32
});

// src/migrations/v32-to-v31.ts
var v32ToV31 = (v32) => ({
  ...v32,
  version: 31,
  widgets: v32.widgets.map((widget) => {
    if (widget.type !== "pips") {
      return widget;
    }
    const {
      layout: _layout,
      curve: _curve,
      startAngle: _startAngle,
      closed: _closed,
      ...pips2
    } = widget;
    return pips2;
  })
});

// src/migrations/v32-to-v33.ts
var artistKey = (credit) => `${credit.name.trim().toLowerCase()}\0${credit.url ?? ""}`;
var artistsFromCredits = (credits) => {
  const byKey = /* @__PURE__ */ new Map();
  for (const credit of credits) {
    const key = artistKey(credit);
    const known = byKey.get(key);
    if (known) {
      known.licenses.add(credit.license ?? "");
      continue;
    }
    byKey.set(key, {
      artist: {
        uid: `artist-${byKey.size + 1}`,
        name: credit.name.trim(),
        ...credit.url ? { url: credit.url } : {}
      },
      licenses: /* @__PURE__ */ new Set([credit.license ?? ""])
    });
  }
  const artists = [...byKey.values()].map(({ artist, licenses }) => {
    const [only] = licenses;
    return licenses.size === 1 && only ? { ...artist, license: credits.find((c) => c.license === only)?.license } : artist;
  });
  const toArtistCredit = (credit) => {
    const index = [...byKey.keys()].indexOf(artistKey(credit));
    const artist = artists[index];
    if (!artist) {
      throw new Error("v32-to-v33: a credit lost its artist");
    }
    return {
      artistUid: artist.uid,
      ...credit.license && !artist.license ? { license: credit.license } : {}
    };
  };
  return { artists, toArtistCredit };
};
var v32ToV33 = (v32) => {
  const credits = [
    v32.image?.credit,
    ...v32.assets.map((file) => file.credit),
    ...v32.entities.map((file) => file.credit),
    ...v32.sheets.map((file) => file.credit),
    ...v32.widgets.map((file) => file.credit),
    ...v32.sceneMaps.map((file) => file.credit),
    ...v32.sceneBackgrounds.map((file) => file.credit)
  ].filter((credit) => !!credit);
  const { artists, toArtistCredit } = artistsFromCredits(credits);
  const artistCreditOf = (credit) => credit ? { artistCredit: toArtistCredit(credit) } : {};
  return {
    ...v32,
    version: 33,
    artists,
    ...v32.image ? (({ credit, ...image }) => ({
      image: { ...image, ...artistCreditOf(credit) }
    }))(v32.image) : {},
    assets: v32.assets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    entities: v32.entities.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    sheets: v32.sheets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    widgets: v32.widgets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    sceneMaps: v32.sceneMaps.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    sceneBackgrounds: v32.sceneBackgrounds.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    }))
  };
};

// src/migrations/v33-to-v32.ts
var v33ToV32 = (v33) => {
  const artistsByUid = new Map(
    v33.artists.map((artist) => [artist.uid, artist])
  );
  const toCredit = (artistCredit) => {
    const artist = artistsByUid.get(artistCredit.artistUid);
    if (!artist) {
      return null;
    }
    const license = artistCredit.license ?? artist.license;
    return {
      name: artist.name,
      ...artist.url ? { url: artist.url } : {},
      ...license ? { license } : {}
    };
  };
  const creditOf = (artistCredit) => {
    const credit = artistCredit ? toCredit(artistCredit) : null;
    return credit ? { credit } : {};
  };
  const { artists: _artists, image, ...rest } = v33;
  return {
    ...rest,
    version: 32,
    ...image ? (({ artistCredit, ...cover }) => ({
      image: { ...cover, ...creditOf(artistCredit) }
    }))(image) : {},
    assets: v33.assets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    entities: v33.entities.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    sheets: v33.sheets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    widgets: v33.widgets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    sceneMaps: v33.sceneMaps.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    sceneBackgrounds: v33.sceneBackgrounds.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    }))
  };
};

// src/migrations/v33-to-v34.ts
var v33ToV34 = (v33) => ({
  ...v33,
  version: 34
});

// src/migrations/v34-to-v33.ts
var v34ToV33 = (v34) => ({
  ...v34,
  version: 33,
  entities: v34.entities.map(({ icon: _icon, hue: _hue, ...entity }) => entity)
});

// src/migrations/v34-to-v35.ts
var v34ToV35 = (v34) => ({
  ...v34,
  version: 35
});

// src/migrations/v35-to-v34.ts
var v35ToV34 = (v35) => ({
  ...v35,
  version: 34,
  entities: v35.entities.map((entity) => ({
    ...entity,
    modes: entity.modes.map(({ lists: _lists, ...mode }) => mode)
  })),
  entitySpawns: v35.entitySpawns.map(
    ({ choices: _choices, ...spawn }) => spawn
  )
});

// src/migrations/v35-to-v36.ts
var v35ToV36 = (v35) => ({
  ...v35,
  version: 36
});

// src/migrations/v36-to-v35.ts
var v36ToV35 = (v36) => {
  const laneWidgetUids = new Set(
    v36.datasets.flatMap((dataset) => dataset.laneWidgetUids ?? [])
  );
  return {
    ...v36,
    version: 35,
    datasets: v36.datasets.map(
      ({ laneWidgetUids: _laneWidgetUids, ...dataset }) => dataset
    ),
    widgets: v36.widgets.filter((widget) => !laneWidgetUids.has(widget.uid)).map(({ lane: _lane, ...widget }) => widget),
    sheets: v36.sheets.map((sheet) => ({
      ...sheet,
      widgetUids: sheet.widgetUids.filter((uid) => !laneWidgetUids.has(uid))
    })),
    variables: v36.variables.map((variable) => {
      if (variable.type === "number" || variable.type === "formula" || variable.type === "entitySpawnRef") {
        const { gameDisplay: _gameDisplay, ...rest } = variable;
        return rest;
      }
      return variable;
    })
  };
};

// src/migrations/v36-to-v37.ts
var v36ToV37 = (v36) => ({
  ...v36,
  version: 37
});

// src/migrations/v37-to-v36.ts
var v37ToV36 = (v37) => ({
  ...v37,
  version: 36,
  datasets: v37.datasets.map(({ onlyIf: _onlyIf, ...dataset }) => dataset),
  variables: v37.variables.map((variable) => {
    if (variable.type === "number") {
      const { refresh: _refresh, ...rest } = variable;
      return rest;
    }
    return variable;
  })
});

// src/migrations/v37-to-v38.ts
var nameOf = (icon) => {
  const words = icon.split("-").join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};
var v37ToV38 = (v37) => ({
  ...v37,
  version: 38,
  datasets: v37.datasets.map((dataset) => {
    const icons = [
      ...new Set(
        v37.variables.flatMap(
          ({ icon, datasetsUids }) => icon && datasetsUids.includes(dataset.uid) ? [icon] : []
        )
      )
    ];
    return icons.length > 0 ? {
      ...dataset,
      categories: icons.map((icon) => ({
        uid: icon,
        name: nameOf(icon),
        icon
      }))
    } : dataset;
  }),
  variables: v37.variables.map(
    ({ icon, ...variable }) => icon && variable.datasetsUids.length > 0 ? {
      ...variable,
      categoryByDataset: Object.fromEntries(
        variable.datasetsUids.map((datasetUid) => [datasetUid, icon])
      )
    } : variable
  )
});

// src/migrations/v38-to-v37.ts
var v38ToV37 = (v38) => {
  const categoriesOf = new Map(
    v38.datasets.map(({ uid, categories }) => [uid, categories ?? []])
  );
  return {
    ...v38,
    version: 37,
    datasets: v38.datasets.map(
      ({ categories: _categories, ...dataset }) => dataset
    ),
    variables: v38.variables.map(({ categoryByDataset, ...variable }) => {
      const icon = variable.datasetsUids.map(
        (datasetUid) => categoriesOf.get(datasetUid)?.find(({ uid }) => uid === categoryByDataset?.[datasetUid])?.icon
      ).find((found) => found !== void 0);
      return icon ? { ...variable, icon } : variable;
    })
  };
};

// src/migrations/v38-to-v39.ts
var v38ToV39 = (v38) => ({
  ...v38,
  version: 39
});

// src/migrations/v39-to-v38.ts
var v39ToV38 = (v39) => ({
  ...v39,
  version: 38,
  entities: v39.entities.map((entity) => {
    if (entity.type !== "character") {
      return entity;
    }
    const { activeModes: _activeModes, ...character } = entity;
    return character;
  })
});

// src/migrations/v39-to-v40.ts
var v39ToV40 = (v39) => {
  const laneWidgetUids = new Set(
    v39.datasets.flatMap(({ laneWidgetUids: laneWidgetUids2 }) => laneWidgetUids2 ?? [])
  );
  return {
    ...v39,
    version: 40,
    datasets: v39.datasets.map(
      ({ laneWidgetUids: _laneWidgetUids, ...dataset }) => dataset
    ),
    widgets: v39.widgets.filter(({ uid }) => !laneWidgetUids.has(uid)).map(({ lane: _lane, ...widget }) => widget),
    attributesSets: []
  };
};

// src/migrations/v40-to-v39.ts
var v40ToV39 = (v40) => {
  const { attributesSets, ...rest } = v40;
  const setWidgetUids = new Set(
    attributesSets.flatMap(({ widgetUids }) => widgetUids)
  );
  return {
    ...rest,
    version: 39,
    widgets: v40.widgets.filter(({ uid }) => !setWidgetUids.has(uid)).map(({ slot: _slot, ...widget }) => widget)
  };
};

// src/migrations/v40-to-v41.ts
var v40ToV41 = (v40) => {
  const looks = /* @__PURE__ */ new Map();
  for (const variable of v40.variables) {
    if ((variable.type === "number" || variable.type === "formula") && variable.gameDisplay) {
      const { color, icon, pipsIcon } = variable.gameDisplay;
      const bounds = variable.type === "formula" ? {
        max: variable.gameDisplay.max,
        maxVariable: variable.gameDisplay.maxVariable
      } : {};
      looks.set(variable.uid, { color, icon, pipsIcon, ...bounds });
    }
  }
  const setWidgetUids = new Set(
    v40.attributesSets.flatMap(({ widgetUids }) => widgetUids)
  );
  return {
    ...v40,
    version: 41,
    variables: v40.variables.map((variable) => {
      if (variable.type !== "number" && variable.type !== "formula") {
        return variable;
      }
      const { gameDisplay: _gameDisplay, ...rest } = variable;
      return rest;
    }),
    widgets: v40.widgets.map((widget) => {
      const look = widget.variableUid ? looks.get(widget.variableUid) : void 0;
      return look && setWidgetUids.has(widget.uid) ? dressed(widget, look) : widget;
    })
  };
};
function dressed(widget, look) {
  const boundsOf = (own) => own.max === void 0 && !own.maxVariable ? { max: look.max, maxVariable: look.maxVariable } : {};
  const style = { ...widget.style, color: widget.style?.color ?? look.color };
  switch (widget.type) {
    case "bar":
      return {
        ...widget,
        ...boundsOf(widget),
        barColor: widget.barColor ?? look.color
      };
    case "pips":
      return {
        ...widget,
        ...boundsOf(widget),
        style,
        icon: widget.icon ?? look.pipsIcon
      };
    case "bigNumber":
      return {
        ...widget,
        ...boundsOf(widget),
        style,
        icon: look.icon
      };
    default:
      return widget;
  }
}

// src/migrations/v41-to-v40.ts
var v41ToV40 = (v41) => ({
  ...v41,
  version: 40,
  widgets: v41.widgets.map((widget) => {
    if (widget.type !== "bigNumber") {
      return widget;
    }
    const { icon: _icon, ...rest } = widget;
    return rest;
  })
});

// src/migrations/v41-to-v42.ts
var v41ToV42 = (v41) => ({
  ...v41,
  version: 42
});

// src/migrations/v42-to-v41.ts
var v42ToV41 = (v42) => ({
  ...v42,
  version: 41,
  variables: v42.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { lists: _lists, entityLists: _entityLists, ...rest } = variable;
    return rest;
  }),
  entities: v42.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(
      ({ lists: _lists, entityLists: _entityLists, ...action }) => action
    )
  }))
});

// src/migrations/v42-to-v43.ts
var v42ToV43 = (v42) => ({
  ...v42,
  version: 43
});

// src/migrations/v43-to-v42.ts
var v43ToV42 = (v43) => ({
  ...v43,
  version: 42,
  entities: v43.entities.map(toV13),
  entitySubtypes: v43.entitySubtypes.flatMap(
    (subtype) => subtype.baseType === "vehicle" ? [] : [{ ...subtype, baseType: subtype.baseType === "aspect" ? "note" : subtype.baseType }]
  ),
  datasets: v43.datasets.map((dataset) => ({
    ...dataset,
    targets: toV42Types(dataset.targets)
  })),
  variables: v43.variables.map(
    (variable) => "targetsTypes" in variable && variable.targetsTypes ? { ...variable, targetsTypes: toV42Types(variable.targetsTypes) } : variable
  )
});
function toV42Types(names) {
  return names.flatMap((name) => {
    if (name === "vehicle") {
      return [];
    }
    return [name === "aspect" ? "note" : name];
  });
}
function toV13(entity) {
  switch (entity.type) {
    case "aspect":
      return { ...entity, type: "note" };
    case "vehicle": {
      const { unique: unique2, scenesUids, ...rest } = entity;
      return unique2 ? { ...rest, type: "place", scenesUids } : { ...rest, type: "creature" };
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

// src/migrations/v43-to-v44.ts
var v43ToV44 = (v43) => ({
  ...v43,
  version: 44
});

// src/migrations/v44-to-v43.ts
var v44ToV43 = (v44) => ({
  ...v44,
  version: 43,
  variables: v44.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { prompts: _prompts, ...rest } = variable;
    return rest;
  }),
  entities: v44.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(({ prompts: _prompts, ...action }) => action)
  }))
});

// src/migrations/v44-to-v45.ts
var v44ToV45 = (v44) => ({
  ...v44,
  version: 45
});

// src/migrations/v45-to-v44.ts
var v45ToV44 = (v45) => ({
  ...v45,
  version: 44,
  variables: v45.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { zone: _zone, ...rest } = variable;
    return rest;
  }),
  entities: v45.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(({ zone: _zone, ...action }) => action)
  }))
});

// src/migrations/v45-to-v46.ts
var v45ToV46 = (v45) => ({
  ...v45,
  version: 46
});

// src/migrations/v46-to-v45.ts
var v46ToV45 = (v46) => {
  const tableNames = new Map(
    v46.dataTables.map(({ uid, name }) => [
      uid,
      name.en ?? Object.values(name)[0] ?? ""
    ])
  );
  function toMarkdown(chunk) {
    if (chunk.type !== "dataTable") {
      return chunk;
    }
    const {
      dataTableUid,
      columnUids: _columnUids,
      onlyRows: _onlyRows,
      ...base2
    } = chunk;
    return {
      ...base2,
      type: "markdown",
      content: tableNames.get(dataTableUid) ?? ""
    };
  }
  return {
    ...v46,
    version: 45,
    chunks: v46.chunks.map(toMarkdown),
    widgets: v46.widgets.map((widget) => {
      if (widget.type !== "bigNumber") {
        return widget;
      }
      const { showMax: _showMax, ...rest } = widget;
      return rest;
    })
  };
};

// src/migrations/v46-to-v47.ts
var v46ToV47 = (v46) => ({
  ...v46,
  version: 47
});

// src/migrations/v47-to-v46.ts
var v47ToV46 = (v47) => ({
  ...v47,
  version: 46,
  entities: v47.entities.map(
    (entity) => entity.item?.kind === "countable" ? { ...entity, item: { kind: "countable" } } : entity
  )
});

// src/migrations/v47-to-v48.ts
var v47ToV48 = (v47) => ({
  ...v47,
  version: 48,
  datasets: v47.datasets.map((dataset) => ({ ...dataset, variablesOrder: [] }))
});

// src/migrations/v48-to-v47.ts
var v48ToV47 = (v48) => ({
  ...v48,
  version: 47,
  variables: v48.variables.map(
    (variable) => variable.type === "roll" ? withoutTable(variable) : variable
  ),
  entities: v48.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(withoutTable)
  })),
  randomTables: v48.randomTables.map((table) => ({
    ...table,
    rows: table.rows.map(({ key: _key, ...row }) => row)
  })),
  datasets: v48.datasets.map(
    ({ variablesOrder: _variablesOrder, ...dataset }) => dataset
  )
});
function withoutTable(action) {
  const { zone, ...rest } = action;
  const isForTable = zone?.table && !zone.outcomes?.length;
  return zone && !isForTable ? { ...rest, zone: toZoneV45(zone) } : rest;
}
function toZoneV45({
  table: _table,
  outcomes,
  ...zone
}) {
  return outcomes ? {
    ...zone,
    outcomes: outcomes.map((outcome) => ({
      ...outcome,
      zone: toZoneV45(outcome.zone)
    }))
  } : zone;
}

// src/migrations/v48-to-v49.ts
var v48ToV49 = (v48) => ({
  ...v48,
  version: 49
});

// src/migrations/v49-to-v48.ts
var NO_ROW = VariableChoiceUidSchema.parse("no-row");
var v49ToV48 = (v49) => ({
  ...v49,
  version: 48,
  chunks: v49.chunks.map(toChunkV46)
});
function toChunkV46(chunk) {
  if (chunk.type !== "dataTable") {
    return chunk;
  }
  const { onlyRows, ...rest } = chunk;
  return onlyRows ? { ...rest, onlyRows: onlyRows.map(toLineV46) } : rest;
}
var toLineV46 = (line) => "values" in line ? line : { columnUid: line.columnUid, values: [NO_ROW] };

// src/migrations/v49-to-v50.ts
var v49ToV50 = (v49) => ({
  ...v49,
  version: 50
});

// src/migrations/v50-to-v49.ts
var v50ToV49 = (v50) => ({
  ...v50,
  version: 49,
  variables: v50.variables.map(
    ({ isHiddenFromAbilities: _isHiddenFromAbilities, ...variable }) => variable
  )
});

// src/migrations/v50-to-v51.ts
var v50ToV51 = (v50) => ({
  ...v50,
  version: 51
});

// src/migrations/v51-to-v50.ts
var v51ToV50 = (v51) => ({
  ...v51,
  version: 50,
  variables: v51.variables.map(
    (variable) => variable.type === "roll" ? withoutQuantity(variable) : variable
  ),
  entities: v51.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(withoutQuantity)
  }))
});
function withoutQuantity({ entityLists, zone, ...action }) {
  return {
    ...action,
    ...entityLists ? { entityLists: entityLists.map(toLineV42) } : {},
    ...zone ? { zone: toZoneV48(zone) } : {}
  };
}
function toZoneV48({
  entityLists,
  outcomes,
  ...zone
}) {
  return {
    ...zone,
    ...entityLists ? { entityLists: entityLists.map(toLineV42) } : {},
    ...outcomes ? {
      outcomes: outcomes.map((outcome) => ({
        ...outcome,
        zone: toZoneV48(outcome.zone)
      }))
    } : {}
  };
}
var toLineV42 = ({
  quantity: _quantity,
  ...line
}) => line;

// src/migrations/index.ts
var MIGRATIONS = {
  1: v1ToV2,
  2: v2ToV3,
  3: v3ToV4,
  4: v4ToV5,
  5: v5ToV6,
  6: v6ToV7,
  7: v7ToV8,
  8: v8ToV9,
  9: v9ToV10,
  10: v10ToV11,
  11: v11ToV12,
  12: v12ToV13,
  13: v13ToV14,
  14: v14ToV15,
  15: v15ToV16,
  16: v16ToV17,
  17: v17ToV18,
  18: v18ToV19,
  19: v19ToV20,
  20: v20ToV21,
  21: v21ToV22,
  22: v22ToV23,
  23: v23ToV24,
  24: v24ToV25,
  25: v25ToV26,
  26: v26ToV27,
  27: v27ToV28,
  28: v28ToV29,
  29: v29ToV30,
  30: v30ToV31,
  31: v31ToV32,
  32: v32ToV33,
  33: v33ToV34,
  34: v34ToV35,
  35: v35ToV36,
  36: v36ToV37,
  37: v37ToV38,
  38: v38ToV39,
  39: v39ToV40,
  40: v40ToV41,
  41: v41ToV42,
  42: v42ToV43,
  43: v43ToV44,
  44: v44ToV45,
  45: v45ToV46,
  46: v46ToV47,
  47: v47ToV48,
  48: v48ToV49,
  49: v49ToV50,
  50: v50ToV51
};
var DOWN_MIGRATIONS = {
  2: v2ToV1,
  3: v3ToV2,
  4: v4ToV3,
  5: v5ToV4,
  6: v6ToV5,
  7: v7ToV6,
  8: v8ToV7,
  9: v9ToV8,
  10: v10ToV9,
  11: v11ToV10,
  12: v12ToV11,
  13: v13ToV12,
  14: v14ToV13,
  15: v15ToV14,
  16: v16ToV15,
  17: v17ToV16,
  18: v18ToV17,
  19: v19ToV18,
  20: v20ToV19,
  21: v21ToV20,
  22: v22ToV21,
  23: v23ToV22,
  24: v24ToV23,
  25: v25ToV24,
  26: v26ToV25,
  27: v27ToV26,
  28: v28ToV27,
  29: v29ToV28,
  30: v30ToV29,
  31: v31ToV30,
  32: v32ToV31,
  33: v33ToV32,
  34: v34ToV33,
  35: v35ToV34,
  36: v36ToV35,
  37: v37ToV36,
  38: v38ToV37,
  39: v39ToV38,
  40: v40ToV39,
  41: v41ToV40,
  42: v42ToV41,
  43: v43ToV42,
  44: v44ToV43,
  45: v45ToV44,
  46: v46ToV45,
  47: v47ToV46,
  48: v48ToV47,
  49: v49ToV48,
  50: v50ToV49,
  51: v51ToV50
};
var SCHEMA_BY_VERSION = {
  1: BeyondPaperV1Schema,
  2: BeyondPaperV2Schema,
  3: BeyondPaperV3Schema,
  4: BeyondPaperV4Schema,
  5: BeyondPaperV5Schema,
  6: BeyondPaperV6Schema,
  7: BeyondPaperV7Schema,
  8: BeyondPaperV8Schema,
  9: BeyondPaperV9Schema,
  10: BeyondPaperV10Schema,
  11: BeyondPaperV11Schema,
  12: BeyondPaperV12Schema,
  13: BeyondPaperV13Schema,
  14: BeyondPaperV14Schema,
  15: BeyondPaperV15Schema,
  16: BeyondPaperV16Schema,
  17: BeyondPaperV17Schema,
  18: BeyondPaperV18Schema,
  19: BeyondPaperV19Schema,
  20: BeyondPaperV20Schema,
  21: BeyondPaperV21Schema,
  22: BeyondPaperV22Schema,
  23: BeyondPaperV23Schema,
  24: BeyondPaperV24Schema,
  25: BeyondPaperV25Schema,
  26: BeyondPaperV26Schema,
  27: BeyondPaperV27Schema,
  28: BeyondPaperV28Schema,
  29: BeyondPaperV29Schema,
  30: BeyondPaperV30Schema,
  31: BeyondPaperV31Schema,
  32: BeyondPaperV32Schema,
  33: BeyondPaperV33Schema,
  34: BeyondPaperV34Schema,
  35: BeyondPaperV35Schema,
  36: BeyondPaperV36Schema,
  37: BeyondPaperV37Schema,
  38: BeyondPaperV38Schema,
  39: BeyondPaperV39Schema,
  40: BeyondPaperV40Schema,
  41: BeyondPaperV41Schema,
  42: BeyondPaperV42Schema,
  43: BeyondPaperV43Schema,
  44: BeyondPaperV44Schema,
  45: BeyondPaperV45Schema,
  46: BeyondPaperV46Schema,
  47: BeyondPaperV47Schema,
  48: BeyondPaperV48Schema,
  49: BeyondPaperV49Schema,
  50: BeyondPaperV50Schema,
  51: BeyondPaperV51Schema
};
var migrate = (raw, targetVersion = BYPP_FORMAT_VERSION) => {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("migrate: input is not an object");
  }
  if (!("version" in raw) || typeof raw.version !== "number") {
    throw new Error("migrate: input is missing a numeric `version` field");
  }
  let current = raw;
  let currentVersion = raw.version;
  const sourceSchema = SCHEMA_BY_VERSION[currentVersion];
  if (sourceSchema) {
    current = parseOrThrow(sourceSchema, current, currentVersion, "input");
  }
  while (currentVersion < targetVersion) {
    const step = MIGRATIONS[currentVersion];
    if (!step) {
      throw new Error(
        `migrate: no upgrade registered from v${currentVersion} to v${currentVersion + 1}`
      );
    }
    current = step(current);
    currentVersion++;
    assertVersionBumped(current, currentVersion);
    current = validateStep(current, currentVersion);
  }
  while (currentVersion > targetVersion) {
    const step = DOWN_MIGRATIONS[currentVersion];
    if (!step) {
      throw new Error(
        `migrate: no downgrade registered from v${currentVersion} to v${currentVersion - 1}`
      );
    }
    current = step(current);
    currentVersion--;
    assertVersionBumped(current, currentVersion);
    current = validateStep(current, currentVersion);
  }
  return current;
};
var parseOrThrow = (schema, value, version, label) => {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n");
    const prefix = label === "input" ? `migrate: input does not conform to v${version} schema` : `migrate: step output for v${version} failed validation`;
    throw new Error(`${prefix}:
${issues}`);
  }
  return result.data;
};
var assertVersionBumped = (current, expected) => {
  const observed = typeof current === "object" && current !== null && "version" in current && typeof current.version === "number" ? current.version : null;
  if (observed !== expected) {
    throw new Error(
      `migrate: step did not set output.version to v${expected} (got ${observed})`
    );
  }
};
var validateStep = (current, version) => {
  const schema = SCHEMA_BY_VERSION[version];
  if (!schema) {
    return current;
  }
  return parseOrThrow(schema, current, version, "step output");
};

// src/models/system-variable.v31.schema.ts
var import_v3210 = require("zod/v3");
var SystemVariableUidV31Schema = import_v3210.z.enum([
  "system-name",
  "system-description",
  "system-image",
  "system-inventory",
  "system-quantity",
  "system-weight"
]);

// src/models/system-variable.v47.schema.ts
var import_v3211 = require("zod/v3");
var SystemVariableUidV47Schema = import_v3211.z.enum([
  ...SystemVariableUidV31Schema.options,
  "system-summons",
  "system-price"
]);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AbilityEntitySchema,
  AbilityEntityV10Schema,
  AbilityEntityV11Schema,
  AbilityEntityV13Schema,
  AbilityEntityV15Schema,
  AbilityEntityV16Schema,
  AbilityEntityV17Schema,
  AbilityEntityV18Schema,
  AbilityEntityV19Schema,
  AbilityEntityV1Schema,
  AbilityEntityV2Schema,
  AbilityEntityV3Schema,
  AbilityEntityV4Schema,
  AbilityEntityV5Schema,
  AbilityEntityV6Schema,
  AbilityEntityV7Schema,
  AbilityEntityV8Schema,
  AbilityEntityV9Schema,
  ActionEntityListLineSchema,
  ActionEntityListLineV42Schema,
  ActionEntityListLineV51Schema,
  ActionListLineSchema,
  ActionListLineV42Schema,
  ActionOutcomeKindSchema,
  ActionOutcomeKindV45Schema,
  ActionOutcomeSchema,
  ActionOutcomeV45Schema,
  ActionOutcomeV48Schema,
  ActionOutcomeV51Schema,
  ActionPromptOptionKeyV44Schema,
  ActionPromptOptionSchema,
  ActionPromptOptionV44Schema,
  ActionPromptSchema,
  ActionPromptV44Schema,
  ActionRequirementComparatorSchema,
  ActionRequirementComparatorV45Schema,
  ActionRequirementSchema,
  ActionRequirementV45Schema,
  ActionRollSchema,
  ActionRollV26Schema,
  ActionSectionsSchema,
  ActionSectionsV26Schema,
  ActionSectionsV42Schema,
  ActionSectionsV44Schema,
  ActionSectionsV45Schema,
  ActionSectionsV48Schema,
  ActionSectionsV51Schema,
  ActionTableSchema,
  ActionTableV48Schema,
  ActionVisualIconCompoSlotConfigSchema,
  ActionVisualSchema,
  ActionVisualV1Schema,
  ActionZoneSchema,
  ActionZoneV45Schema,
  ActionZoneV48Schema,
  ActionZoneV51Schema,
  ArtistCreditSchema,
  ArtistCreditV1Schema,
  ArtistSchema,
  ArtistV33Schema,
  AspectEntitySchema,
  AspectEntityV14Schema,
  AspectEntityV15Schema,
  AspectEntityV16Schema,
  AspectEntityV17Schema,
  AspectEntityV18Schema,
  AspectEntityV19Schema,
  AssetBaseSchema,
  AssetBaseV1Schema,
  AssetBaseV2Schema,
  AssetBaseV3Schema,
  AssetBaseV4Schema,
  AssetSchema,
  AssetUidSchema,
  AssetV1Schema,
  AssetV2Schema,
  AssetV3Schema,
  AssetV4Schema,
  AttributesSetLaneSchema,
  AttributesSetLaneV40Schema,
  AttributesSetSchema,
  AttributesSetV40Schema,
  AttributionSchema,
  AttributionV3Schema,
  AudioAssetSchema,
  AudioAssetV1Schema,
  AudioAssetV2Schema,
  AudioAssetV3Schema,
  AudioAssetV4Schema,
  AudioExternalAssetSchema,
  AudioExternalAssetV1Schema,
  AudioExternalAssetV2Schema,
  AudioExternalAssetV3Schema,
  AudioExternalAssetV4Schema,
  BYPP_FORMAT_EXT,
  BYPP_FORMAT_VERSION,
  BarOrientationSchema,
  BarOrientationV1Schema,
  BeyondPaperSchema,
  BeyondPaperV10Schema,
  BeyondPaperV11Schema,
  BeyondPaperV12Schema,
  BeyondPaperV13Schema,
  BeyondPaperV14Schema,
  BeyondPaperV15Schema,
  BeyondPaperV16Schema,
  BeyondPaperV17Schema,
  BeyondPaperV18Schema,
  BeyondPaperV19Schema,
  BeyondPaperV1Schema,
  BeyondPaperV20Schema,
  BeyondPaperV21Schema,
  BeyondPaperV22Schema,
  BeyondPaperV23Schema,
  BeyondPaperV24Schema,
  BeyondPaperV25Schema,
  BeyondPaperV26Schema,
  BeyondPaperV27Schema,
  BeyondPaperV28Schema,
  BeyondPaperV29Schema,
  BeyondPaperV2Schema,
  BeyondPaperV30Schema,
  BeyondPaperV31Schema,
  BeyondPaperV32Schema,
  BeyondPaperV33Schema,
  BeyondPaperV34Schema,
  BeyondPaperV35Schema,
  BeyondPaperV36Schema,
  BeyondPaperV37Schema,
  BeyondPaperV38Schema,
  BeyondPaperV39Schema,
  BeyondPaperV3Schema,
  BeyondPaperV40Schema,
  BeyondPaperV41Schema,
  BeyondPaperV42Schema,
  BeyondPaperV43Schema,
  BeyondPaperV44Schema,
  BeyondPaperV45Schema,
  BeyondPaperV46Schema,
  BeyondPaperV47Schema,
  BeyondPaperV48Schema,
  BeyondPaperV49Schema,
  BeyondPaperV4Schema,
  BeyondPaperV50Schema,
  BeyondPaperV51Schema,
  BeyondPaperV5Schema,
  BeyondPaperV6Schema,
  BeyondPaperV7Schema,
  BeyondPaperV8Schema,
  BeyondPaperV9Schema,
  BooleanVariableSchema,
  BooleanVariableV11Schema,
  BooleanVariableV16Schema,
  BooleanVariableV1Schema,
  BooleanVariableV22Schema,
  BooleanVariableV8Schema,
  BundleCreditSchema,
  BundleCreditV29Schema,
  BundleImageSchema,
  BundleImageV14Schema,
  BundleImageV15Schema,
  ByppFileUrlSchema,
  ByppFileUrlV1Schema,
  CategoryByDatasetSchema,
  CategoryByDatasetV16Schema,
  CcLicenseSchema,
  CcLicenseV3Schema,
  CharacterEntitySchema,
  CharacterEntityV10Schema,
  CharacterEntityV11Schema,
  CharacterEntityV12Schema,
  CharacterEntityV13Schema,
  CharacterEntityV15Schema,
  CharacterEntityV16Schema,
  CharacterEntityV17Schema,
  CharacterEntityV18Schema,
  CharacterEntityV19Schema,
  CharacterEntityV1Schema,
  CharacterEntityV2Schema,
  CharacterEntityV3Schema,
  CharacterEntityV4Schema,
  CharacterEntityV5Schema,
  CharacterEntityV6Schema,
  CharacterEntityV7Schema,
  CharacterEntityV8Schema,
  CharacterEntityV9Schema,
  ChoiceOptionSchema,
  ChoiceOptionV1Schema,
  ChoiceOptionV27Schema,
  ChoiceVariableSchema,
  ChoiceVariableV11Schema,
  ChoiceVariableV16Schema,
  ChoiceVariableV1Schema,
  ChoiceVariableV22Schema,
  ChoiceVariableV8Schema,
  ChunkBaseSchema,
  ChunkBaseV1Schema,
  ChunkBaseV2Schema,
  ChunkBlockStyleSchema,
  ChunkBlockStyleV1Schema,
  ChunkDataTableSchema,
  ChunkDataTableV46Schema,
  ChunkDataTableV49Schema,
  ChunkGallerySchema,
  ChunkGalleryV1Schema,
  ChunkGalleryV2Schema,
  ChunkHeadingLevelSchema,
  ChunkHeadingLevelV1Schema,
  ChunkHeadingModeSchema,
  ChunkHeadingModeV1Schema,
  ChunkMarkdownSchema,
  ChunkMarkdownV12Schema,
  ChunkRandomSchema,
  ChunkRandomV1Schema,
  ChunkRandomV2Schema,
  ChunkSchema,
  ChunkTextProxyV1Schema,
  ChunkTextProxyV2Schema,
  ChunkTextSchema,
  ChunkTextV11Schema,
  ChunkTextV1Schema,
  ChunkTextV2Schema,
  ChunkUidSchema,
  ChunkV11Schema,
  ChunkV12Schema,
  ChunkV1Schema,
  ChunkV2Schema,
  ChunkV46Schema,
  ChunkV49Schema,
  CreatureEntitySchema,
  CreatureEntityV10Schema,
  CreatureEntityV11Schema,
  CreatureEntityV13Schema,
  CreatureEntityV14Schema,
  CreatureEntityV15Schema,
  CreatureEntityV16Schema,
  CreatureEntityV17Schema,
  CreatureEntityV18Schema,
  CreatureEntityV19Schema,
  CreatureEntityV1Schema,
  CreatureEntityV2Schema,
  CreatureEntityV3Schema,
  CreatureEntityV4Schema,
  CreatureEntityV5Schema,
  CreatureEntityV6Schema,
  CreatureEntityV7Schema,
  CreatureEntityV8Schema,
  CreatureEntityV9Schema,
  CreditSchema,
  CreditV1Schema,
  CurrencySchema,
  CurrencyV47Schema,
  CustomImageSceneBackgroundSchema,
  CustomImageSceneBackgroundV1Schema,
  CustomImageSceneBackgroundV2Schema,
  CustomImageSceneBackgroundV3Schema,
  CustomImageSceneBackgroundV4Schema,
  CustomImageSceneBackgroundV5Schema,
  CustomImageSceneMapSchema,
  CustomImageSceneMapV1Schema,
  CustomImageSceneMapV2Schema,
  CustomImageSceneMapV3Schema,
  CustomImageSceneMapV4Schema,
  CustomImageSceneMapV5Schema,
  CustomVideoSceneBackgroundSchema,
  CustomVideoSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV5Schema,
  CustomVideoSceneMapSchema,
  CustomVideoSceneMapV1Schema,
  CustomVideoSceneMapV2Schema,
  CustomVideoSceneMapV3Schema,
  CustomVideoSceneMapV4Schema,
  CustomVideoSceneMapV5Schema,
  DOWN_MIGRATIONS,
  DataTableCellValueSchema,
  DataTableCellValueV2Schema,
  DataTableColumnBooleanSchema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceSchema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnDataTableLookupSchema,
  DataTableColumnDataTableLookupV2Schema,
  DataTableColumnDataTableRefSchema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnIconSchema,
  DataTableColumnIconV2Schema,
  DataTableColumnNumberSchema,
  DataTableColumnNumberV2Schema,
  DataTableColumnSchema,
  DataTableColumnTextSchema,
  DataTableColumnTextV2Schema,
  DataTableColumnTranslatableTextSchema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnUidSchema,
  DataTableColumnV2Schema,
  DataTableColumnV4Schema,
  DataTableComparatorSchema,
  DataTableComparatorV49Schema,
  DataTableConditionSchema,
  DataTableConditionV46Schema,
  DataTableConditionV49Schema,
  DataTableDirectLookupVariableSchema,
  DataTableDirectLookupVariableV11Schema,
  DataTableDirectLookupVariableV16Schema,
  DataTableDirectLookupVariableV22Schema,
  DataTableDirectLookupVariableV6Schema,
  DataTableDirectLookupVariableV8Schema,
  DataTableLookupVariableSchema,
  DataTableLookupVariableV11Schema,
  DataTableLookupVariableV16Schema,
  DataTableLookupVariableV22Schema,
  DataTableLookupVariableV2Schema,
  DataTableLookupVariableV8Schema,
  DataTableNumberConditionSchema,
  DataTableNumberConditionV49Schema,
  DataTableRefVariableSchema,
  DataTableRefVariableV11Schema,
  DataTableRefVariableV16Schema,
  DataTableRefVariableV22Schema,
  DataTableRefVariableV2Schema,
  DataTableRefVariableV8Schema,
  DataTableRowSchema,
  DataTableRowUidSchema,
  DataTableRowV2Schema,
  DataTableRowV3Schema,
  DataTableSchema,
  DataTableUidSchema,
  DataTableV2Schema,
  DataTableV3Schema,
  DataTableV4Schema,
  DatasetCategorySchema,
  DatasetCategoryV7Schema,
  DatasetConditionSchema,
  DatasetConditionV6Schema,
  DatasetSchema,
  DatasetTargetSchema,
  DatasetTargetV1Schema,
  DatasetTargetV2Schema,
  DatasetUidSchema,
  DatasetV1Schema,
  DatasetV2Schema,
  DatasetV3Schema,
  DatasetV4Schema,
  DatasetV5Schema,
  DatasetV6Schema,
  DatasetV7Schema,
  DatasetV8Schema,
  DatasetV9Schema,
  Dd2VttSceneMapV1Schema,
  DialectFontV1Schema,
  DialectFontV2Schema,
  DialectSchema,
  DialectUidSchema,
  DialectV1Schema,
  DialectV2Schema,
  DialectV3Schema,
  ENTITY_IMAGE_RENDITIONS,
  EntityActionSchema,
  EntityActionV1Schema,
  EntityActionV2Schema,
  EntityActionV3Schema,
  EntityActionV4Schema,
  EntityActionV5Schema,
  EntityActionV6Schema,
  EntityActionV7Schema,
  EntityActionV8Schema,
  EntityAssetSchema,
  EntityAssetV1Schema,
  EntityAssetV2Schema,
  EntityAssetV3Schema,
  EntityAssetV4Schema,
  EntityBaseSchema,
  EntityBaseV10Schema,
  EntityBaseV11Schema,
  EntityBaseV13Schema,
  EntityBaseV15Schema,
  EntityBaseV16Schema,
  EntityBaseV17Schema,
  EntityBaseV18Schema,
  EntityBaseV19Schema,
  EntityBaseV1Schema,
  EntityBaseV2Schema,
  EntityBaseV3Schema,
  EntityBaseV4Schema,
  EntityBaseV5Schema,
  EntityBaseV6Schema,
  EntityBaseV7Schema,
  EntityBaseV8Schema,
  EntityBaseV9Schema,
  EntityImageFormatSchema,
  EntityImageFormatV5Schema,
  EntityImageObjectFitSchema,
  EntityImageObjectFitV5Schema,
  EntityLookupVariableSchema,
  EntityLookupVariableV11Schema,
  EntityLookupVariableV16Schema,
  EntityLookupVariableV22Schema,
  EntityLookupVariableV9Schema,
  EntityModeSchema,
  EntityModeUidSchema,
  EntityModeV31Schema,
  EntityModeV35Schema,
  EntityRefVariableSchema,
  EntityRefVariableV11Schema,
  EntityRefVariableV16Schema,
  EntityRefVariableV22Schema,
  EntityRefVariableV9Schema,
  EntitySchema,
  EntityShortcutRowSchema,
  EntityShortcutRowV31Schema,
  EntityShortcutSchema,
  EntityShortcutV31Schema,
  EntitySpawnRefVariableSchema,
  EntitySpawnRefVariableV12Schema,
  EntitySpawnRefVariableV14Schema,
  EntitySpawnRefVariableV16Schema,
  EntitySpawnRefVariableV22Schema,
  EntitySpawnSchema,
  EntitySpawnUidSchema,
  EntitySpawnV1Schema,
  EntitySpawnV2Schema,
  EntitySpawnV3Schema,
  EntitySubtypeSchema,
  EntitySubtypeUidSchema,
  EntitySubtypeV30Schema,
  EntitySubtypeV43Schema,
  EntityTypeSchema,
  EntityTypeV14Schema,
  EntityTypeV1Schema,
  EntityTypeV2Schema,
  EntityTypeV3Schema,
  EntityTypeV4Schema,
  EntityTypeV5Schema,
  EntityTypeV6Schema,
  EntityUidSchema,
  EntityV10Schema,
  EntityV11Schema,
  EntityV12Schema,
  EntityV13Schema,
  EntityV14Schema,
  EntityV15Schema,
  EntityV16Schema,
  EntityV17Schema,
  EntityV18Schema,
  EntityV19Schema,
  EntityV1Schema,
  EntityV2Schema,
  EntityV3Schema,
  EntityV4Schema,
  EntityV5Schema,
  EntityV6Schema,
  EntityV7Schema,
  EntityV8Schema,
  EntityV9Schema,
  EventEntitySchema,
  EventEntityV10Schema,
  EventEntityV11Schema,
  EventEntityV13Schema,
  EventEntityV15Schema,
  EventEntityV16Schema,
  EventEntityV17Schema,
  EventEntityV18Schema,
  EventEntityV19Schema,
  EventEntityV1Schema,
  EventEntityV2Schema,
  EventEntityV3Schema,
  EventEntityV4Schema,
  EventEntityV5Schema,
  EventEntityV6Schema,
  EventEntityV7Schema,
  EventEntityV8Schema,
  EventEntityV9Schema,
  FormulaGameDisplayV14Schema,
  FormulaVariableSchema,
  FormulaVariableV11Schema,
  FormulaVariableV14Schema,
  FormulaVariableV16Schema,
  FormulaVariableV17Schema,
  FormulaVariableV1Schema,
  FormulaVariableV22Schema,
  FormulaVariableV8Schema,
  GameDisplayPortraitV14Schema,
  GameDisplayShapeV14Schema,
  GridDataSchema,
  GridDataV1Schema,
  GroupEntitySchema,
  GroupEntityV10Schema,
  GroupEntityV11Schema,
  GroupEntityV13Schema,
  GroupEntityV15Schema,
  GroupEntityV16Schema,
  GroupEntityV17Schema,
  GroupEntityV18Schema,
  GroupEntityV19Schema,
  GroupEntityV1Schema,
  GroupEntityV2Schema,
  GroupEntityV3Schema,
  GroupEntityV4Schema,
  GroupEntityV5Schema,
  GroupEntityV6Schema,
  GroupEntityV7Schema,
  GroupEntityV8Schema,
  GroupEntityV9Schema,
  GroupRankCharacterSchema,
  GroupRankCharacterV1Schema,
  GroupRankSchema,
  GroupRankV1Schema,
  IconCompoSchema,
  IconCompoSlotConfigSchema,
  IconCompoSlotConfigV1Schema,
  IconCompoV1Schema,
  ImageAssetSchema,
  ImageAssetV1Schema,
  ImageAssetV2Schema,
  ImageAssetV3Schema,
  ImageAssetV4Schema,
  ImageDimensionsSchema,
  ImageDimensionsV1Schema,
  ImageVariableSchema,
  ImageVariableV11Schema,
  ImageVariableV16Schema,
  ImageVariableV22Schema,
  ImageVariableV5Schema,
  ImageVariableV8Schema,
  ItemEntitySchema,
  ItemEntityV10Schema,
  ItemEntityV11Schema,
  ItemEntityV13Schema,
  ItemEntityV14Schema,
  ItemEntityV15Schema,
  ItemEntityV16Schema,
  ItemEntityV17Schema,
  ItemEntityV18Schema,
  ItemEntityV19Schema,
  ItemEntityV1Schema,
  ItemEntityV2Schema,
  ItemEntityV3Schema,
  ItemEntityV4Schema,
  ItemEntityV5Schema,
  ItemEntityV6Schema,
  ItemEntityV7Schema,
  ItemEntityV8Schema,
  ItemEntityV9Schema,
  ItemKindSchema,
  ItemKindV31Schema,
  ItemKindV47Schema,
  KNOWN_AUDIO_EXTS,
  KNOWN_EXTERNAL_AUDIO_PROVIDERS,
  KNOWN_VTT_SOURCE_FORMATS,
  ListOptionSchema,
  ListOptionV35Schema,
  MIGRATIONS,
  ModeListUpdateSchema,
  ModeListUpdateV35Schema,
  NoteEntitySchema,
  NoteEntityV10Schema,
  NoteEntityV11Schema,
  NoteEntityV13Schema,
  NoteEntityV15Schema,
  NoteEntityV16Schema,
  NoteEntityV17Schema,
  NoteEntityV18Schema,
  NoteEntityV19Schema,
  NoteEntityV1Schema,
  NoteEntityV2Schema,
  NoteEntityV3Schema,
  NoteEntityV4Schema,
  NoteEntityV5Schema,
  NoteEntityV6Schema,
  NoteEntityV7Schema,
  NoteEntityV8Schema,
  NoteEntityV9Schema,
  NumberGameDisplayV14Schema,
  NumberVariableSchema,
  NumberVariableV11Schema,
  NumberVariableV13Schema,
  NumberVariableV14Schema,
  NumberVariableV15Schema,
  NumberVariableV16Schema,
  NumberVariableV17Schema,
  NumberVariableV1Schema,
  NumberVariableV22Schema,
  NumberVariableV2Schema,
  NumberVariableV8Schema,
  ObjectFitSchema,
  ObjectFitV6Schema,
  PageEntitySchema,
  PageEntityV1Schema,
  PageSchema,
  PageStandardSchema,
  PageStandardV1Schema,
  PageUidSchema,
  PageV1Schema,
  ParentAttributionSchema,
  ParentAttributionV3Schema,
  ParentAttributionV4Schema,
  PipsLayoutSchema,
  PipsLayoutV15Schema,
  PlaceEntitySchema,
  PlaceEntityV10Schema,
  PlaceEntityV11Schema,
  PlaceEntityV13Schema,
  PlaceEntityV15Schema,
  PlaceEntityV16Schema,
  PlaceEntityV17Schema,
  PlaceEntityV18Schema,
  PlaceEntityV19Schema,
  PlaceEntityV1Schema,
  PlaceEntityV2Schema,
  PlaceEntityV3Schema,
  PlaceEntityV4Schema,
  PlaceEntityV5Schema,
  PlaceEntityV6Schema,
  PlaceEntityV7Schema,
  PlaceEntityV8Schema,
  PlaceEntityV9Schema,
  RandomTableRowSchema,
  RandomTableRowUidSchema,
  RandomTableRowV1Schema,
  RandomTableRowV2Schema,
  RandomTableRowV48Schema,
  RandomTableRowV7Schema,
  RandomTableSchema,
  RandomTableUidSchema,
  RandomTableV1Schema,
  RandomTableV2Schema,
  RandomTableV48Schema,
  RandomTableV7Schema,
  RequirementSchema,
  RequirementSourceSchema,
  RequirementSourceV1Schema,
  RequirementV1Schema,
  RollVariableSchema,
  RollVariableV10Schema,
  RollVariableV11Schema,
  RollVariableV16Schema,
  RollVariableV18Schema,
  RollVariableV19Schema,
  RollVariableV1Schema,
  RollVariableV20Schema,
  RollVariableV21Schema,
  RollVariableV22Schema,
  RollVariableV23Schema,
  RollVariableV8Schema,
  SCHEMA_BY_VERSION,
  SceneBackgroundBaseSchema,
  SceneBackgroundBaseV1Schema,
  SceneBackgroundBaseV2Schema,
  SceneBackgroundSchema,
  SceneBackgroundUidSchema,
  SceneBackgroundV1Schema,
  SceneBackgroundV2Schema,
  SceneBackgroundV3Schema,
  SceneBackgroundV4Schema,
  SceneBackgroundV5Schema,
  SceneGameModeV1Schema,
  SceneMapBaseSchema,
  SceneMapBaseV1Schema,
  SceneMapBaseV2Schema,
  SceneMapSchema,
  SceneMapUidSchema,
  SceneMapV1Schema,
  SceneMapV2Schema,
  SceneMapV3Schema,
  SceneMapV4Schema,
  SceneMapV5Schema,
  SceneSchema,
  SceneUidSchema,
  SceneV1Schema,
  SceneV2Schema,
  SheetSchema,
  SheetUidSchema,
  SheetV2Schema,
  SheetV3Schema,
  SheetV5Schema,
  SheetV6Schema,
  SheetV7Schema,
  SheetV8Schema,
  SheetV9Schema,
  ShortcutActionFromSchema,
  ShortcutActionFromV31Schema,
  SidesSchema,
  SidesV6Schema,
  SpawnOwnerSchema,
  SpawnOwnerV2Schema,
  SpawnRefGameDisplaySchema,
  SpawnRefGameDisplayV14Schema,
  StackOrderEntrySchema,
  StackOrderEntryV31Schema,
  StoryEntitySchema,
  StoryEntityV10Schema,
  StoryEntityV11Schema,
  StoryEntityV13Schema,
  StoryEntityV15Schema,
  StoryEntityV16Schema,
  StoryEntityV17Schema,
  StoryEntityV18Schema,
  StoryEntityV19Schema,
  StoryEntityV1Schema,
  StoryEntityV2Schema,
  StoryEntityV3Schema,
  StoryEntityV4Schema,
  StoryEntityV5Schema,
  StoryEntityV6Schema,
  StoryEntityV7Schema,
  StoryEntityV8Schema,
  StoryEntityV9Schema,
  StyleSchema,
  StyleV1Schema,
  StyleV2Schema,
  StyleV3Schema,
  StyleV4Schema,
  StyleV5Schema,
  StyleV6Schema,
  SystemVariableUidSchema,
  SystemVariableUidV31Schema,
  SystemVariableUidV47Schema,
  TagCategorySchema,
  TagCategoryUidSchema,
  TagCategoryV1Schema,
  TagCategoryV2Schema,
  TagSchema,
  TagUidSchema,
  TagV1Schema,
  TagV2Schema,
  TagV3Schema,
  TextVariableSchema,
  TextVariableV11Schema,
  TextVariableV16Schema,
  TextVariableV1Schema,
  TextVariableV22Schema,
  TextVariableV8Schema,
  ThemeSchema,
  ThemeStyleSchema,
  ThemeStyleV25Schema,
  ThemeTagStyleSchema,
  ThemeTagStyleV25Schema,
  ThemeV25Schema,
  TranslatableTextSchema,
  TranslatableTextV2Schema,
  VariableBaseSchema,
  VariableBaseV1Schema,
  VariableBaseV8Schema,
  VariableChoiceUidSchema,
  VariableDataValueSchema,
  VariableDataValueV1Schema,
  VariableLabelV27Schema,
  VariableSchema,
  VariableUidSchema,
  VariableUpdateSchema,
  VariableUpdateV26Schema,
  VariableV10Schema,
  VariableV11Schema,
  VariableV12Schema,
  VariableV13Schema,
  VariableV14Schema,
  VariableV15Schema,
  VariableV16Schema,
  VariableV17Schema,
  VariableV18Schema,
  VariableV19Schema,
  VariableV1Schema,
  VariableV20Schema,
  VariableV21Schema,
  VariableV22Schema,
  VariableV23Schema,
  VariableV2Schema,
  VariableV5Schema,
  VariableV6Schema,
  VariableV7Schema,
  VariableV8Schema,
  VariableV9Schema,
  VariablesDataRecordSchema,
  VariablesDataRecordV1Schema,
  VehicleEntitySchema,
  VehicleEntityV14Schema,
  VehicleEntityV15Schema,
  VehicleEntityV16Schema,
  VehicleEntityV17Schema,
  VehicleEntityV18Schema,
  VehicleEntityV19Schema,
  VideoAssetSchema,
  VideoAssetV1Schema,
  VideoAssetV2Schema,
  VideoAssetV3Schema,
  VideoAssetV4Schema,
  WidgetActionRollSchema,
  WidgetActionRollV16Schema,
  WidgetActionRollV17Schema,
  WidgetActionRollV18Schema,
  WidgetActionRollV8Schema,
  WidgetActionRollV9Schema,
  WidgetBackgroundSchema,
  WidgetBackgroundV6Schema,
  WidgetBarSchema,
  WidgetBarV1Schema,
  WidgetBaseSchema,
  WidgetBaseV1Schema,
  WidgetBigNumberSchema,
  WidgetBigNumberV19Schema,
  WidgetBigNumberV1Schema,
  WidgetBigNumberV46Schema,
  WidgetBulletListSchema,
  WidgetBulletListV1Schema,
  WidgetEmptySchema,
  WidgetEmptyV1Schema,
  WidgetEntityGridSchema,
  WidgetEntityGridV10Schema,
  WidgetEntityGridV14Schema,
  WidgetEntityGridV16Schema,
  WidgetEntityGridV17Schema,
  WidgetEntityGridV18Schema,
  WidgetEntityImageSchema,
  WidgetEntityImageV5Schema,
  WidgetInlineListSchema,
  WidgetInlineListV1Schema,
  WidgetLaneV17Schema,
  WidgetPipsSchema,
  WidgetPipsV15Schema,
  WidgetPipsV16Schema,
  WidgetPipsV17Schema,
  WidgetPipsV18Schema,
  WidgetPipsV1Schema,
  WidgetPlainTextSchema,
  WidgetPlainTextV1Schema,
  WidgetSchema,
  WidgetSlotSchema,
  WidgetSlotV18Schema,
  WidgetToggleSchema,
  WidgetToggleV1Schema,
  WidgetUidSchema,
  WidgetV10Schema,
  WidgetV11Schema,
  WidgetV12Schema,
  WidgetV13Schema,
  WidgetV14Schema,
  WidgetV15Schema,
  WidgetV16Schema,
  WidgetV17Schema,
  WidgetV18Schema,
  WidgetV19Schema,
  WidgetV1Schema,
  WidgetV46Schema,
  WidgetV5Schema,
  WidgetV7Schema,
  WidgetV8Schema,
  WidgetV9Schema,
  WidgetWheelSchema,
  WithArchiveSchema,
  WithArchiveV1Schema,
  WithArchiveV2Schema,
  WithAreaSchema,
  WithAreaV1Schema,
  WithArtistCreditSchema,
  WithArtistCreditV1Schema,
  WithAssetsSchema,
  WithAssetsV1Schema,
  WithAudioUrlsSchema,
  WithAudioUrlsV1Schema,
  WithAudioUrlsV2Schema,
  WithCreditSchema,
  WithCreditV1Schema,
  WithDataSchema,
  WithDataV1Schema,
  WithIconV1Schema,
  WithImagesUrlsSchema,
  WithImagesUrlsV1Schema,
  WithImagesUrlsV2Schema,
  WithImagesUrlsV3Schema,
  WithLocalizedNameSchema,
  WithLocalizedNameV2Schema,
  WithNameSchema,
  WithNameV1Schema,
  WithPagesSchema,
  WithPagesV1Schema,
  WithPagesV2Schema,
  WithPositionSchema,
  WithPositionV1Schema,
  WithScenesSchema,
  WithScenesV1Schema,
  WithScenesV2Schema,
  WithStyleSchema,
  WithStyleV1Schema,
  WithStyleV2Schema,
  WithStyleV3Schema,
  WithStyleV4Schema,
  WithStyleV5Schema,
  WithStyleV6Schema,
  WithVideoUrlsSchema,
  WithVideoUrlsV1Schema,
  WithVideoUrlsV2Schema,
  WithWidgetActionsSchema,
  WithWidgetActionsV8Schema,
  migrate
});
//# sourceMappingURL=index.cjs.map