import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildComputeTypeSchema, type BuildComputeType } from "./build-compute-type.js";

export type JobConfig = {
  /**
   * Specifies the size of the build instance. Amplify supports three instance sizes: STANDARD_8GB,
   * LARGE_16GB, and XLARGE_72GB. If you don't specify a value, Amplify uses the STANDARD_8GB
   * default. The following list describes the CPU, memory, and storage capacity for each build
   * instance type: STANDARD_8GB vCPUs: 4 Memory: 8 GiB Disk space: 128 GB LARGE_16GB vCPUs: 8
   * Memory: 16 GiB Disk space: 128 GB XLARGE_72GB vCPUs: 36 Memory: 72 GiB Disk space: 256 GB
   */
  buildComputeType: BuildComputeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobConfigSchema: Schema<JobConfig> = s.object<JobConfig>(
  {
    buildComputeType: buildComputeTypeSchema,
  },
  { additionalProperties: s.json() },
);
