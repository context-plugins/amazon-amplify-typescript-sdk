import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type AutoBranchCreationConfig = {
  /** Describes the current stage for the autocreated branch. */
  stage?: Stage;
  /** The framework for the autocreated branch. */
  framework?: string;
  /** Enables auto building for the autocreated branch. */
  enableAutoBuild?: boolean;
  /** The environment variables for the autocreated branch. */
  environmentVariables?: Record<string, string>;
  /**
   * The basic authorization credentials for the autocreated branch. You must base64-encode the
   * authorization credentials and provide them in the format user:password.
   */
  basicAuthCredentials?: string;
  /** Enables basic authorization for the autocreated branch. */
  enableBasicAuth?: boolean;
  /**
   * Enables performance mode for the branch. Performance mode optimizes for faster hosting
   * performance by keeping content cached at the edge for a longer interval. When performance mode
   * is enabled, hosting configuration or code changes can take up to 10 minutes to roll out.
   */
  enablePerformanceMode?: boolean;
  /** The build specification (build spec) for the autocreated branch. */
  buildSpec?: string;
  /** Enables pull request previews for the autocreated branch. */
  enablePullRequestPreview?: boolean;
  /** The Amplify environment name for the pull request. */
  pullRequestEnvironmentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoBranchCreationConfigSchema: Schema<AutoBranchCreationConfig> =
  s.object<AutoBranchCreationConfig>(
    {
      stage: s.optional(s.lazy(() => stageSchema)),
      framework: s.optional(s.string()),
      enableAutoBuild: s.optional(s.boolean()),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      basicAuthCredentials: s.optional(s.string()),
      enableBasicAuth: s.optional(s.boolean()),
      enablePerformanceMode: s.optional(s.boolean()),
      buildSpec: s.optional(s.string()),
      enablePullRequestPreview: s.optional(s.boolean()),
      pullRequestEnvironmentName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
