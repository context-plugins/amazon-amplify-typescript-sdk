import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wafStatusSchema, type WafStatus } from "./waf-status.js";

export type WafConfiguration = {
  /** The Amazon Resource Name (ARN) for the web ACL associated with an Amplify app. */
  webAclArn?: string;
  /** The status of the process to associate or disassociate a web ACL to an Amplify app. */
  wafStatus?: WafStatus;
  /** The reason for the current status of the Firewall configuration. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafConfigurationSchema: Schema<WafConfiguration> = s.object<WafConfiguration>(
  {
    webAclArn: s.optional(s.string()),
    wafStatus: s.optional(s.lazy(() => wafStatusSchema)),
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
