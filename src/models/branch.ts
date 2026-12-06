import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backendSchema, type Backend } from "./backend.js";
import { stageBranchSchema, type StageBranch } from "./stage-branch.js";

export type Branch = {
  /** The Amazon Resource Name (ARN) for a branch that is part of an Amplify app. */
  branchArn: string;
  /** The name for the branch that is part of an Amplify app. */
  branchName: string;
  /** The description for the branch that is part of an Amplify app. */
  description: string;
  /** The tag for the branch of an Amplify app. */
  tags?: Record<string, string>;
  /** The current stage for the branch that is part of an Amplify app. */
  stage: StageBranch;
  /** The display name for the branch. This is used as the default domain prefix. */
  displayName: string;
  /** Enables notifications for a branch that is part of an Amplify app. */
  enableNotification: boolean;
  /** A timestamp of when Amplify created the branch. */
  createTime: Date;
  /** A timestamp for the last updated time for a branch. */
  updateTime: Date;
  /** The environment variables specific to a branch of an Amplify app. */
  environmentVariables: Record<string, string>;
  /** Enables auto-building on push for a branch of an Amplify app. */
  enableAutoBuild: boolean;
  /**
   * Specifies whether the skew protection feature is enabled for the branch. Deployment skew
   * protection is available to Amplify applications to eliminate version skew issues between client
   * and servers in web applications. When you apply skew protection to a branch, you can ensure
   * that your clients always interact with the correct version of server-side assets, regardless of
   * when a deployment occurs. For more information about skew protection, see Skew protection for
   * Amplify deployments in the Amplify User Guide.
   */
  enableSkewProtection?: boolean;
  /** The custom domains for a branch of an Amplify app. */
  customDomains: string[];
  /** The framework for a branch of an Amplify app. */
  framework: string;
  /** The ID of the active job for a branch of an Amplify app. */
  activeJobId: string;
  /** The total number of jobs that are part of an Amplify app. */
  totalNumberOfJobs: string;
  /** Enables basic authorization for a branch of an Amplify app. */
  enableBasicAuth: boolean;
  /**
   * Enables performance mode for the branch. Performance mode optimizes for faster hosting
   * performance by keeping content cached at the edge for a longer interval. When performance mode
   * is enabled, hosting configuration or code changes can take up to 10 minutes to roll out.
   */
  enablePerformanceMode?: boolean;
  /** The thumbnail URL for the branch of an Amplify app. */
  thumbnailUrl?: string;
  /**
   * The basic authorization credentials for a branch of an Amplify app. You must base64-encode the
   * authorization credentials and provide them in the format user:password.
   */
  basicAuthCredentials?: string;
  /** The build specification (build spec) content for the branch of an Amplify app. */
  buildSpec?: string;
  /** The content Time to Live (TTL) for the website in seconds. */
  ttl: string;
  /** A list of custom resources that are linked to this branch. */
  associatedResources?: string[];
  /** Enables pull request previews for the branch. */
  enablePullRequestPreview: boolean;
  /** The Amplify environment name for the pull request. */
  pullRequestEnvironmentName?: string;
  /** The destination branch if the branch is a pull request branch. */
  destinationBranch?: string;
  /** The source branch if the branch is a pull request branch. */
  sourceBranch?: string;
  /**
   * The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. This
   * property is available to Amplify Gen 1 apps only. When you deploy an application with Amplify
   * Gen 2, you provision the app's backend infrastructure using Typescript code.
   */
  backendEnvironmentArn?: string;
  backend?: Backend;
  /**
   * The Amazon Resource Name (ARN) of the IAM role for a branch of an SSR app. The Compute role
   * allows the Amplify Hosting compute service to securely access specific Amazon Web Services
   * resources based on the role's permissions. For more information about the SSR Compute role, see
   * Adding an SSR Compute role in the Amplify User Guide.
   */
  computeRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const branchSchema: Schema<Branch> = s.object<Branch>(
  {
    branchArn: s.string(),
    branchName: s.string(),
    description: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    stage: stageBranchSchema,
    displayName: s.string(),
    enableNotification: s.boolean(),
    createTime: s.dateTime(),
    updateTime: s.dateTime(),
    environmentVariables: s.record(s.string(), s.string()),
    enableAutoBuild: s.boolean(),
    enableSkewProtection: s.optional(s.boolean()),
    customDomains: s.array(s.string()),
    framework: s.string(),
    activeJobId: s.string(),
    totalNumberOfJobs: s.string(),
    enableBasicAuth: s.boolean(),
    enablePerformanceMode: s.optional(s.boolean()),
    thumbnailUrl: s.optional(s.string()),
    basicAuthCredentials: s.optional(s.string()),
    buildSpec: s.optional(s.string()),
    ttl: s.string(),
    associatedResources: s.optional(s.array(s.string())),
    enablePullRequestPreview: s.boolean(),
    pullRequestEnvironmentName: s.optional(s.string()),
    destinationBranch: s.optional(s.string()),
    sourceBranch: s.optional(s.string()),
    backendEnvironmentArn: s.optional(s.string()),
    backend: s.optional(s.lazy(() => backendSchema)),
    computeRoleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
