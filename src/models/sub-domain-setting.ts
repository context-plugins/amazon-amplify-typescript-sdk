import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubDomainSetting = {
  /** The prefix setting for the subdomain. */
  prefix: string;
  /** The branch name setting for the subdomain. */
  branchName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subDomainSettingSchema: Schema<SubDomainSetting> = s.object<SubDomainSetting>(
  {
    prefix: s.string(),
    branchName: s.string(),
  },
  { additionalProperties: s.json() },
);
