import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSettingsSchema, type CertificateSettings } from "./certificate-settings.js";
import { subDomainSettingSchema, type SubDomainSetting } from "./sub-domain-setting.js";

export type AppsDomainsRequestUpdateDomainAssociation = {
  /** Enables the automated creation of subdomains for branches. */
  enableAutoSubDomain?: boolean;
  /** Describes the settings for the subdomain. */
  subDomainSettings?: SubDomainSetting[];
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

export const appsDomainsRequestUpdateDomainAssociationSchema: Schema<AppsDomainsRequestUpdateDomainAssociation> =
  s.object<AppsDomainsRequestUpdateDomainAssociation>(
    {
      enableAutoSubDomain: s.optional(s.boolean()),
      subDomainSettings: s.optional(s.array(s.lazy(() => subDomainSettingSchema))),
      autoSubDomainCreationPatterns: s.optional(s.array(s.string())),
      autoSubDomainIamRole: s.optional(s.string()),
      certificateSettings: s.optional(s.lazy(() => certificateSettingsSchema)),
      _keysMap: {
        autoSubDomainIamRole: "autoSubDomainIAMRole",
      },
    },
    { additionalProperties: s.json() },
  );
