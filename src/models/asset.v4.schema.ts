/**
 * Asset models, as of **bypp format v33**: every variant credits its file by
 * reference to an artist (`artistCredit`, see `with-artist-credit.v1.schema`)
 * instead of v3's written-out `credit`. Nothing else changes.
 */

import { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import {
  AssetBaseV3Schema,
  AudioAssetV3Schema,
  AudioExternalAssetV3Schema,
  EntityAssetV3Schema,
  ImageAssetV3Schema,
  VideoAssetV3Schema,
} from "./asset.v3.schema";

const NO_CREDIT = { credit: true } as const;

export const AssetBaseV4Schema = AssetBaseV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema,
);
export type AssetBaseV4 = z.infer<typeof AssetBaseV4Schema>;

export const ImageAssetV4Schema = ImageAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema,
);
export type ImageAssetV4 = z.infer<typeof ImageAssetV4Schema>;

export const VideoAssetV4Schema = VideoAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema,
);
export type VideoAssetV4 = z.infer<typeof VideoAssetV4Schema>;

export const AudioAssetV4Schema = AudioAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema,
);
export type AudioAssetV4 = z.infer<typeof AudioAssetV4Schema>;

export const AudioExternalAssetV4Schema = AudioExternalAssetV3Schema.omit(
  NO_CREDIT,
).merge(WithArtistCreditV1Schema);
export type AudioExternalAssetV4 = z.infer<typeof AudioExternalAssetV4Schema>;

export const EntityAssetV4Schema = EntityAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema,
);
export type EntityAssetV4 = z.infer<typeof EntityAssetV4Schema>;

export const AssetV4Schema = z.discriminatedUnion("type", [
  ImageAssetV4Schema,
  VideoAssetV4Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema,
  EntityAssetV4Schema,
]);
export type AssetV4 = z.infer<typeof AssetV4Schema>;

export { KNOWN_EXTERNAL_AUDIO_PROVIDERS } from "./asset.v2.schema";
export type { KnownExternalAudioProvider } from "./asset.v2.schema";
