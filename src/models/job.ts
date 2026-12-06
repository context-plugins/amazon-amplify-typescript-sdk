import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";
import { stepSchema, type Step } from "./step.js";

export type Job = {
  summary: JobSummary;
  /** The execution steps for an execution job, for an Amplify app. */
  steps: Step[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSchema: Schema<Job> = s.object<Job>(
  {
    summary: jobSummarySchema,
    steps: s.array(s.lazy(() => stepSchema)),
  },
  { additionalProperties: s.json() },
);
