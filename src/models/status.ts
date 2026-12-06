import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status for the job. */
export const Status = {
  Created: "CREATED",
  Pending: "PENDING",
  Provisioning: "PROVISIONING",
  Running: "RUNNING",
  Failed: "FAILED",
  Succeed: "SUCCEED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
