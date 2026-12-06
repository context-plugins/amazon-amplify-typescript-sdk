import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the domain association. */
export const DomainStatus = {
  PendingVerification: "PENDING_VERIFICATION",
  InProgress: "IN_PROGRESS",
  Available: "AVAILABLE",
  ImportingCustomCertificate: "IMPORTING_CUSTOM_CERTIFICATE",
  PendingDeployment: "PENDING_DEPLOYMENT",
  AwaitingAppCname: "AWAITING_APP_CNAME",
  Failed: "FAILED",
  Creating: "CREATING",
  RequestingCertificate: "REQUESTING_CERTIFICATE",
  Updating: "UPDATING",
} as const;
export type DomainStatus = (typeof DomainStatus)[keyof typeof DomainStatus] | (string & {});

export const domainStatusSchema: EnumSchema<DomainStatus> = s.enumOf<DomainStatus>(DomainStatus);
