import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BackendEnvironment = {
  /** The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. */
  backendEnvironmentArn: string;
  /** The name for a backend environment that is part of an Amplify app. */
  environmentName: string;
  /** The AWS CloudFormation stack name of a backend environment. */
  stackName?: string;
  /** The name of deployment artifacts. */
  deploymentArtifacts?: string;
  /** The creation date and time for a backend environment that is part of an Amplify app. */
  createTime: Date;
  /** The last updated date and time for a backend environment that is part of an Amplify app. */
  updateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backendEnvironmentSchema: Schema<BackendEnvironment> = s.object<BackendEnvironment>(
  {
    backendEnvironmentArn: s.string(),
    environmentName: s.string(),
    stackName: s.optional(s.string()),
    deploymentArtifacts: s.optional(s.string()),
    createTime: s.dateTime(),
    updateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
