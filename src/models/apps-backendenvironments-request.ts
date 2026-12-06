import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppsBackendenvironmentsRequest = {
  /** The name for the backend environment. */
  environmentName: string;
  /** The AWS CloudFormation stack name of a backend environment. */
  stackName?: string;
  /** The name of deployment artifacts. */
  deploymentArtifacts?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsBackendenvironmentsRequestSchema: Schema<AppsBackendenvironmentsRequest> =
  s.object<AppsBackendenvironmentsRequest>(
    {
      environmentName: s.string(),
      stackName: s.optional(s.string()),
      deploymentArtifacts: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
