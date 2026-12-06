import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The platform for the Amplify app. For a static app, set the platform type to WEB. For a dynamic
 * server-side rendered (SSR) app, set the platform type to WEB_COMPUTE. For an app requiring
 * Amplify Hosting's original SSR support only, set the platform type to WEB_DYNAMIC. If you are
 * deploying an SSG only app with Next.js version 14 or later, you must set the platform type to
 * WEB_COMPUTE.
 */
export const PlatformAppsRequestUpdateApp = {
  Web: "WEB",
  WebDynamic: "WEB_DYNAMIC",
  WebCompute: "WEB_COMPUTE",
} as const;
export type PlatformAppsRequestUpdateApp =
  | (typeof PlatformAppsRequestUpdateApp)[keyof typeof PlatformAppsRequestUpdateApp]
  | (string & {});

export const platformAppsRequestUpdateAppSchema: EnumSchema<PlatformAppsRequestUpdateApp> =
  s.enumOf<PlatformAppsRequestUpdateApp>(PlatformAppsRequestUpdateApp);
