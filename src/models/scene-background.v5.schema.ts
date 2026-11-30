/**
 * Scene background models, as of **bypp format v33**: a background credits
 * its file by reference to an artist (`artistCredit`, see
 * `with-artist-credit.v1.schema`) instead of v4's written-out `credit`.
 */

import { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import {
  CustomImageSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV4Schema,
} from "./scene-background.v4.schema";

export const CustomImageSceneBackgroundV5Schema =
  CustomImageSceneBackgroundV4Schema.omit({ credit: true }).merge(
    WithArtistCreditV1Schema,
  );
export type CustomImageSceneBackgroundV5 = z.infer<
  typeof CustomImageSceneBackgroundV5Schema
>;

export const CustomVideoSceneBackgroundV5Schema =
  CustomVideoSceneBackgroundV4Schema.omit({ credit: true }).merge(
    WithArtistCreditV1Schema,
  );
export type CustomVideoSceneBackgroundV5 = z.infer<
  typeof CustomVideoSceneBackgroundV5Schema
>;

export const SceneBackgroundV5Schema = z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema,
]);
export type SceneBackgroundV5 = z.infer<typeof SceneBackgroundV5Schema>;
