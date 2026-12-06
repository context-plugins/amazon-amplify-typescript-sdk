import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the size of the build instance. Amplify supports three instance sizes: STANDARD_8GB,
 * LARGE_16GB, and XLARGE_72GB. If you don't specify a value, Amplify uses the STANDARD_8GB default.
 * The following list describes the CPU, memory, and storage capacity for each build instance type:
 * STANDARD_8GB vCPUs: 4 Memory: 8 GiB Disk space: 128 GB LARGE_16GB vCPUs: 8 Memory: 16 GiB Disk
 * space: 128 GB XLARGE_72GB vCPUs: 36 Memory: 72 GiB Disk space: 256 GB
 */
export const BuildComputeType = {
  Standard8Gb: "STANDARD_8GB",
  Large16Gb: "LARGE_16GB",
  Xlarge72Gb: "XLARGE_72GB",
} as const;
export type BuildComputeType = (typeof BuildComputeType)[keyof typeof BuildComputeType] | (string & {});

export const buildComputeTypeSchema: EnumSchema<BuildComputeType> =
  s.enumOf<BuildComputeType>(BuildComputeType);
