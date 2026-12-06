import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the process to associate or disassociate a web ACL to an Amplify app. */
export const WafStatus = {
  Associating: "ASSOCIATING",
  AssociationFailed: "ASSOCIATION_FAILED",
  AssociationSuccess: "ASSOCIATION_SUCCESS",
  Disassociating: "DISASSOCIATING",
  DisassociationFailed: "DISASSOCIATION_FAILED",
} as const;
export type WafStatus = (typeof WafStatus)[keyof typeof WafStatus] | (string & {});

export const wafStatusSchema: EnumSchema<WafStatus> = s.enumOf<WafStatus>(WafStatus);
