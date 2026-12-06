import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoBranchCreationConfigSchema,
  type AutoBranchCreationConfig,
} from "./auto-branch-creation-config.js";
import { cacheConfigSchema, type CacheConfig } from "./cache-config.js";
import { customRuleSchema, type CustomRule } from "./custom-rule.js";
import { jobConfigSchema, type JobConfig } from "./job-config.js";
import { platformSchema, type Platform } from "./platform.js";
import { productionBranchSchema, type ProductionBranch } from "./production-branch.js";
import { repositoryCloneMethodSchema, type RepositoryCloneMethod } from "./repository-clone-method.js";
import { wafConfigurationSchema, type WafConfiguration } from "./waf-configuration.js";

export type App = {
  /** The unique ID of the Amplify app. */
  appId: string;
  /** The Amazon Resource Name (ARN) of the Amplify app. */
  appArn: string;
  /** The name for the Amplify app. */
  name: string;
  /** The tag for the Amplify app. */
  tags?: Record<string, string>;
  /** The description for the Amplify app. */
  description: string;
  /** The Git repository for the Amplify app. */
  repository: string;
  /**
   * The platform for the Amplify app. For a static app, set the platform type to WEB. For a dynamic
   * server-side rendered (SSR) app, set the platform type to WEB_COMPUTE. For an app requiring
   * Amplify Hosting's original SSR support only, set the platform type to WEB_DYNAMIC. If you are
   * deploying an SSG only app with Next.js 14 or later, you must use the platform type WEB_COMPUTE.
   */
  platform: Platform;
  /** A timestamp of when Amplify created the application. */
  createTime: Date;
  /** A timestamp of when Amplify updated the application. */
  updateTime: Date;
  /**
   * The Amazon Resource Name (ARN) of the IAM role for an SSR app. The Compute role allows the
   * Amplify Hosting compute service to securely access specific Amazon Web Services resources based
   * on the role's permissions. For more information about the SSR Compute role, see Adding an SSR
   * Compute role in the Amplify User Guide.
   */
  computeRoleArn?: string;
  /** The Amazon Resource Name (ARN) of the IAM service role for the Amplify app. */
  iamServiceRoleArn?: string;
  /**
   * The environment variables for the Amplify app. For a list of the environment variables that are
   * accessible to Amplify by default, see Amplify Environment variables in the Amplify Hosting User
   * Guide.
   */
  environmentVariables: Record<string, string>;
  /** The default domain for the Amplify app. */
  defaultDomain: string;
  /** Enables the auto-building of branches for the Amplify app. */
  enableBranchAutoBuild: boolean;
  /**
   * Automatically disconnect a branch in the Amplify console when you delete a branch from your Git
   * repository.
   */
  enableBranchAutoDeletion?: boolean;
  /** Enables basic authorization for the Amplify app's branches. */
  enableBasicAuth: boolean;
  /**
   * The basic authorization credentials for branches for the Amplify app. You must base64-encode
   * the authorization credentials and provide them in the format user:password.
   */
  basicAuthCredentials?: string;
  /** Describes the custom redirect and rewrite rules for the Amplify app. */
  customRules?: CustomRule[];
  productionBranch?: ProductionBranch;
  /** Describes the content of the build specification (build spec) for the Amplify app. */
  buildSpec?: string;
  /** Describes the custom HTTP headers for the Amplify app. */
  customHeaders?: string;
  /** Enables automated branch creation for the Amplify app. */
  enableAutoBranchCreation?: boolean;
  /** Describes the automated branch creation glob patterns for the Amplify app. */
  autoBranchCreationPatterns?: string[];
  autoBranchCreationConfig?: AutoBranchCreationConfig;
  /**
   * This is for internal use. The Amplify service uses this parameter to specify the authentication
   * protocol to use to access the Git repository for an Amplify app. Amplify specifies TOKEN for a
   * GitHub repository, SIGV4 for an Amazon Web Services CodeCommit repository, and SSH for GitLab
   * and Bitbucket repositories.
   */
  repositoryCloneMethod?: RepositoryCloneMethod;
  cacheConfig?: CacheConfig;
  /** A timestamp of when Amplify created the webhook in your Git repository. */
  webhookCreateTime?: Date;
  wafConfiguration?: WafConfiguration;
  jobConfig?: JobConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appSchema: Schema<App> = s.object<App>(
  {
    appId: s.string(),
    appArn: s.string(),
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    description: s.string(),
    repository: s.string(),
    platform: platformSchema,
    createTime: s.dateTime(),
    updateTime: s.dateTime(),
    computeRoleArn: s.optional(s.string()),
    iamServiceRoleArn: s.optional(s.string()),
    environmentVariables: s.record(s.string(), s.string()),
    defaultDomain: s.string(),
    enableBranchAutoBuild: s.boolean(),
    enableBranchAutoDeletion: s.optional(s.boolean()),
    enableBasicAuth: s.boolean(),
    basicAuthCredentials: s.optional(s.string()),
    customRules: s.optional(s.array(s.lazy(() => customRuleSchema))),
    productionBranch: s.optional(s.lazy(() => productionBranchSchema)),
    buildSpec: s.optional(s.string()),
    customHeaders: s.optional(s.string()),
    enableAutoBranchCreation: s.optional(s.boolean()),
    autoBranchCreationPatterns: s.optional(s.array(s.string())),
    autoBranchCreationConfig: s.optional(s.lazy(() => autoBranchCreationConfigSchema)),
    repositoryCloneMethod: s.optional(s.lazy(() => repositoryCloneMethodSchema)),
    cacheConfig: s.optional(s.lazy(() => cacheConfigSchema)),
    webhookCreateTime: s.optional(s.dateTime()),
    wafConfiguration: s.optional(s.lazy(() => wafConfigurationSchema)),
    jobConfig: s.optional(s.lazy(() => jobConfigSchema)),
  },
  { additionalProperties: s.json() },
);
