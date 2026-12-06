import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backendSchema, type Backend } from "./backend.js";
import {
  stageAppsBranchesRequestSchema,
  type StageAppsBranchesRequest,
} from "./stage-apps-branches-request.js";

export type AppsBranchesRequest = {
  /** The name for the branch. */
  branchName: string;
  /** The description for the branch. */
  description?: string;
  /** Describes the current stage for the branch. */
  stage?: StageAppsBranchesRequest;
  /** The framework for the branch. */
  framework?: string;
  /** Enables notifications for the branch. */
  enableNotification?: boolean;
  /** Enables auto building for the branch. */
  enableAutoBuild?: boolean;
  /**
   * Specifies whether the skew protection feature is enabled for the branch. Deployment skew
   * protection is available to Amplify applications to eliminate version skew issues between client
   * and servers in web applications. When you apply skew protection to a branch, you can ensure
   * that your clients always interact with the correct version of server-side assets, regardless of
   * when a deployment occurs. For more information about skew protection, see Skew protection for
   * Amplify deployments in the Amplify User Guide.
   */
  enableSkewProtection?: boolean;
  /** The environment variables for the branch. */
  environmentVariables?: Record<string, string>;
  /**
   * The basic authorization credentials for the branch. You must base64-encode the authorization
   * credentials and provide them in the format user:password.
   */
  basicAuthCredentials?: string;
  /** Enables basic authorization for the branch. */
  enableBasicAuth?: boolean;
  /**
   * Enables performance mode for the branch. Performance mode optimizes for faster hosting
   * performance by keeping content cached at the edge for a longer interval. When performance mode
   * is enabled, hosting configuration or code changes can take up to 10 minutes to roll out.
   */
  enablePerformanceMode?: boolean;
  /** The tag for the branch. */
  tags?: Record<string, string>;
  /** The build specification (build spec) for the branch. */
  buildSpec?: string;
  /** The content Time To Live (TTL) for the website in seconds. */
  ttl?: string;
  /** The display name for a branch. This is used as the default domain prefix. */
  displayName?: string;
  /** Enables pull request previews for this branch. */
  enablePullRequestPreview?: boolean;
  /** The Amplify environment name for the pull request. */
  pullRequestEnvironmentName?: string;
  /**
   * The Amazon Resource Name (ARN) for a backend environment that is part of a Gen 1 Amplify app.
   * This field is available to Amplify Gen 1 apps only where the backend is created using Amplify
   * Studio or the Amplify command line interface (CLI).
   */
  backendEnvironmentArn?: string;
  backend?: Backend;
  /**
   * The Amazon Resource Name (ARN) of the IAM role to assign to a branch of an SSR app. The SSR
   * Compute role allows the Amplify Hosting compute service to securely access specific Amazon Web
   * Services resources based on the role's permissions. For more information about the SSR Compute
   * role, see Adding an SSR Compute role in the Amplify User Guide.
   */
  computeRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsBranchesRequestSchema: Schema<AppsBranchesRequest> = s.object<AppsBranchesRequest>(
  {
    branchName: s.string(),
    description: s.optional(s.string()),
    stage: s.optional(s.lazy(() => stageAppsBranchesRequestSchema)),
    framework: s.optional(s.string()),
    enableNotification: s.optional(s.boolean()),
    enableAutoBuild: s.optional(s.boolean()),
    enableSkewProtection: s.optional(s.boolean()),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    basicAuthCredentials: s.optional(s.string()),
    enableBasicAuth: s.optional(s.boolean()),
    enablePerformanceMode: s.optional(s.boolean()),
    tags: s.optional(s.record(s.string(), s.string())),
    buildSpec: s.optional(s.string()),
    ttl: s.optional(s.string()),
    displayName: s.optional(s.string()),
    enablePullRequestPreview: s.optional(s.boolean()),
    pullRequestEnvironmentName: s.optional(s.string()),
    backendEnvironmentArn: s.optional(s.string()),
    backend: s.optional(s.lazy(() => backendSchema)),
    computeRoleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
