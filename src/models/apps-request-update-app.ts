import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoBranchCreationConfigSchema,
  type AutoBranchCreationConfig,
} from "./auto-branch-creation-config.js";
import { cacheConfigSchema, type CacheConfig } from "./cache-config.js";
import { customRuleSchema, type CustomRule } from "./custom-rule.js";
import { jobConfigSchema, type JobConfig } from "./job-config.js";
import {
  platformAppsRequestUpdateAppSchema,
  type PlatformAppsRequestUpdateApp,
} from "./platform-apps-request-update-app.js";

export type AppsRequestUpdateApp = {
  /** The name for an Amplify app. */
  name?: string;
  /** The description for an Amplify app. */
  description?: string;
  /**
   * The platform for the Amplify app. For a static app, set the platform type to WEB. For a dynamic
   * server-side rendered (SSR) app, set the platform type to WEB_COMPUTE. For an app requiring
   * Amplify Hosting's original SSR support only, set the platform type to WEB_DYNAMIC. If you are
   * deploying an SSG only app with Next.js version 14 or later, you must set the platform type to
   * WEB_COMPUTE.
   */
  platform?: PlatformAppsRequestUpdateApp;
  /**
   * The Amazon Resource Name (ARN) of the IAM role to assign to an SSR app. The SSR Compute role
   * allows the Amplify Hosting compute service to securely access specific Amazon Web Services
   * resources based on the role's permissions. For more information about the SSR Compute role, see
   * Adding an SSR Compute role in the Amplify User Guide.
   */
  computeRoleArn?: string;
  /** The Amazon Resource Name (ARN) of the IAM service role for the Amplify app. */
  iamServiceRoleArn?: string;
  /** The environment variables for an Amplify app. */
  environmentVariables?: Record<string, string>;
  /** Enables branch auto-building for an Amplify app. */
  enableBranchAutoBuild?: boolean;
  /**
   * Automatically disconnects a branch in the Amplify console when you delete a branch from your
   * Git repository.
   */
  enableBranchAutoDeletion?: boolean;
  /** Enables basic authorization for an Amplify app. */
  enableBasicAuth?: boolean;
  /**
   * The basic authorization credentials for an Amplify app. You must base64-encode the
   * authorization credentials and provide them in the format user:password.
   */
  basicAuthCredentials?: string;
  /** The custom redirect and rewrite rules for an Amplify app. */
  customRules?: CustomRule[];
  /** The build specification (build spec) for an Amplify app. */
  buildSpec?: string;
  /** The custom HTTP headers for an Amplify app. */
  customHeaders?: string;
  /** Enables automated branch creation for an Amplify app. */
  enableAutoBranchCreation?: boolean;
  /** Describes the automated branch creation glob patterns for an Amplify app. */
  autoBranchCreationPatterns?: string[];
  autoBranchCreationConfig?: AutoBranchCreationConfig;
  /** The name of the Git repository for an Amplify app. */
  repository?: string;
  /**
   * The OAuth token for a third-party source control system for an Amplify app. The OAuth token is
   * used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not
   * stored. Use oauthToken for repository providers other than GitHub, such as Bitbucket or
   * CodeCommit. To authorize access to GitHub as your repository provider, use accessToken. You
   * must specify either oauthToken or accessToken when you update an app. Existing Amplify apps
   * deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly
   * recommend that you migrate these apps to us
   */
  oauthToken?: string;
  /**
   * The personal access token for a GitHub repository for an Amplify app. The personal access token
   * is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is
   * not stored. Use accessToken for GitHub repositories only. To authorize access to a repository
   * provider such as Bitbucket or CodeCommit, use oauthToken. You must specify either accessToken
   * or oauthToken when you update an app. Existing Amplify apps deployed from a GitHub repository
   * using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these
   * apps to use the GitHub App. For m
   */
  accessToken?: string;
  jobConfig?: JobConfig;
  cacheConfig?: CacheConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsRequestUpdateAppSchema: Schema<AppsRequestUpdateApp> = s.object<AppsRequestUpdateApp>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    platform: s.optional(s.lazy(() => platformAppsRequestUpdateAppSchema)),
    computeRoleArn: s.optional(s.string()),
    iamServiceRoleArn: s.optional(s.string()),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    enableBranchAutoBuild: s.optional(s.boolean()),
    enableBranchAutoDeletion: s.optional(s.boolean()),
    enableBasicAuth: s.optional(s.boolean()),
    basicAuthCredentials: s.optional(s.string()),
    customRules: s.optional(s.array(s.lazy(() => customRuleSchema))),
    buildSpec: s.optional(s.string()),
    customHeaders: s.optional(s.string()),
    enableAutoBranchCreation: s.optional(s.boolean()),
    autoBranchCreationPatterns: s.optional(s.array(s.string())),
    autoBranchCreationConfig: s.optional(s.lazy(() => autoBranchCreationConfigSchema)),
    repository: s.optional(s.string()),
    oauthToken: s.optional(s.string()),
    accessToken: s.optional(s.string()),
    jobConfig: s.optional(s.lazy(() => jobConfigSchema)),
    cacheConfig: s.optional(s.lazy(() => cacheConfigSchema)),
  },
  { additionalProperties: s.json() },
);
