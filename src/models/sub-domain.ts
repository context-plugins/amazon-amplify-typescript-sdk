import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subDomainSettingSchema, type SubDomainSetting } from "./sub-domain-setting.js";

export type SubDomain = {
  subDomainSetting: SubDomainSetting;
  /** The verified status of the subdomain */
  verified: boolean;
  /** The DNS record for the subdomain. */
  dnsRecord: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subDomainSchema: Schema<SubDomain> = s.object<SubDomain>(
  {
    subDomainSetting: subDomainSettingSchema,
    verified: s.boolean(),
    dnsRecord: s.string(),
  },
  { additionalProperties: s.json() },
);
