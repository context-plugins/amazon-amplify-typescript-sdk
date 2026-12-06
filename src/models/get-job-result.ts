import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type GetJobResult = {
  job: Job;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobResultSchema: Schema<GetJobResult> = s.object<GetJobResult>(
  {
    job: jobSchema,
  },
  { additionalProperties: s.json() },
);
