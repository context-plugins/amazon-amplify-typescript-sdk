import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the domain update operation that is currently in progress. The following list
 * describes the valid update states. REQUESTING_CERTIFICATE The certificate is in the process of
 * being updated. PENDING_VERIFICATION Indicates that an Amplify managed certificate is in the
 * process of being verified. This occurs during the creation of a custom domain or when a custom
 * domain is updated to use a managed certificate. IMPORTING_CUSTOM_CERTIFICATE Indicates that an
 * Amplify custom certificate is in the process of being imported. This occurs during the creation
 * of a custom domain or when a custom
 */
export const UpdateStatus = {
  RequestingCertificate: "REQUESTING_CERTIFICATE",
  PendingVerification: "PENDING_VERIFICATION",
  ImportingCustomCertificate: "IMPORTING_CUSTOM_CERTIFICATE",
  PendingDeployment: "PENDING_DEPLOYMENT",
  AwaitingAppCname: "AWAITING_APP_CNAME",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateFailed: "UPDATE_FAILED",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
