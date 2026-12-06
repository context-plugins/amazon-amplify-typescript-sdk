import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type CacheConfig = {
  /**
   * The type of cache configuration to use for an Amplify app. The AMPLIFY_MANAGED cache
   * configuration automatically applies an optimized cache configuration for your app based on its
   * platform, routing rules, and rewrite rules. The AMPLIFY_MANAGED_NO_COOKIES cache configuration
   * type is the same as AMPLIFY_MANAGED, except that it excludes all cookies from the cache key.
   * This is the default setting.
   */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacheConfigSchema: Schema<CacheConfig> = s.object<CacheConfig>(
  {
    type: typeSchema,
  },
  { additionalProperties: s.json() },
);
