import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";

export type StartDeploymentResult = {
  jobSummary: JobSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDeploymentResultSchema: Schema<StartDeploymentResult> = s.object<StartDeploymentResult>(
  {
    jobSummary: jobSummarySchema,
  },
  { additionalProperties: s.json() },
);
