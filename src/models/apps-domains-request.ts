import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSettingsSchema, type CertificateSettings } from "./certificate-settings.js";
import { subDomainSettingSchema, type SubDomainSetting } from "./sub-domain-setting.js";

export type AppsDomainsRequest = {
  /** The domain name for the domain association. */
  domainName: string;
  /** Enables the automated creation of subdomains for branches. */
  enableAutoSubDomain?: boolean;
  /** The setting for the subdomain. */
  subDomainSettings: SubDomainSetting[];
  /** Sets the branch patterns for automatic subdomain creation. */
  autoSubDomainCreationPatterns?: string[];
  /**
   * The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name
   * (ARN) for automatically creating subdomains.
   */
  autoSubDomainIamRole?: string;
  certificateSettings?: CertificateSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsDomainsRequestSchema: Schema<AppsDomainsRequest> = s.object<AppsDomainsRequest>(
  {
    domainName: s.string(),
    enableAutoSubDomain: s.optional(s.boolean()),
    subDomainSettings: s.array(s.lazy(() => subDomainSettingSchema)),
    autoSubDomainCreationPatterns: s.optional(s.array(s.string())),
    autoSubDomainIamRole: s.optional(s.string()),
    certificateSettings: s.optional(s.lazy(() => certificateSettingsSchema)),
    _keysMap: {
      autoSubDomainIamRole: "autoSubDomainIAMRole",
    },
  },
  { additionalProperties: s.json() },
);
