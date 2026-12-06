import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of source specified by the sourceURL. If the value is ZIP, the source is a .zip file. If
 * the value is BUCKET_PREFIX, the source is an Amazon S3 bucket and prefix. If no value is
 * specified, the default is ZIP.
 */
export const SourceUrlType = {
  Zip: "ZIP",
  BucketPrefix: "BUCKET_PREFIX",
} as const;
export type SourceUrlType = (typeof SourceUrlType)[keyof typeof SourceUrlType] | (string & {});

export const sourceUrlTypeSchema: EnumSchema<SourceUrlType> = s.enumOf<SourceUrlType>(SourceUrlType);
