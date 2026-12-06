import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of cache configuration to use for an Amplify app. The AMPLIFY_MANAGED cache
 * configuration automatically applies an optimized cache configuration for your app based on its
 * platform, routing rules, and rewrite rules. The AMPLIFY_MANAGED_NO_COOKIES cache configuration
 * type is the same as AMPLIFY_MANAGED, except that it excludes all cookies from the cache key. This
 * is the default setting.
 */
export const Type = {
  AmplifyManaged: "AMPLIFY_MANAGED",
  AmplifyManagedNoCookies: "AMPLIFY_MANAGED_NO_COOKIES",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
