import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the execution step. */
export const StatusStep = {
  Created: "CREATED",
  Pending: "PENDING",
  Provisioning: "PROVISIONING",
  Running: "RUNNING",
  Failed: "FAILED",
  Succeed: "SUCCEED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
} as const;
export type StatusStep = (typeof StatusStep)[keyof typeof StatusStep] | (string & {});

export const statusStepSchema: EnumSchema<StatusStep> = s.enumOf<StatusStep>(StatusStep);
