import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSchema, type App } from "./app.js";

export type ListAppsResult = {
  /** A list of Amplify apps. */
  apps: App[];
  /**
   * A pagination token. Set to null to start listing apps from start. If non-null, the pagination
   * token is returned in a result. Pass its value in here to list more projects.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAppsResultSchema: Schema<ListAppsResult> = s.object<ListAppsResult>(
  {
    apps: s.array(s.lazy(() => appSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
