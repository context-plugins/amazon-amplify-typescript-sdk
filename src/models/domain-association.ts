import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { domainStatusSchema, type DomainStatus } from "./domain-status.js";
import { subDomainSchema, type SubDomain } from "./sub-domain.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";

export type DomainAssociation = {
  /** The Amazon Resource Name (ARN) for the domain association. */
  domainAssociationArn: string;
  /** The name of the domain. */
  domainName: string;
  /** Enables the automated creation of subdomains for branches. */
  enableAutoSubDomain: boolean;
  /** Sets branch patterns for automatic subdomain creation. */
  autoSubDomainCreationPatterns?: string[];
  /**
   * The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name
   * (ARN) for automatically creating subdomains.
   */
  autoSubDomainIamRole?: string;
  /** The current status of the domain association. */
  domainStatus: DomainStatus;
  /**
   * The status of the domain update operation that is currently in progress. The following list
   * describes the valid update states. REQUESTING_CERTIFICATE The certificate is in the process of
   * being updated. PENDING_VERIFICATION Indicates that an Amplify managed certificate is in the
   * process of being verified. This occurs during the creation of a custom domain or when a custom
   * domain is updated to use a managed certificate. IMPORTING_CUSTOM_CERTIFICATE Indicates that an
   * Amplify custom certificate is in the process of being imported. This occurs during the creation
   * of a custom domain or when a custom
   */
  updateStatus?: UpdateStatus;
  /** Additional information that describes why the domain association is in the current state. */
  statusReason: string;
  /** The DNS record for certificate verification. */
  certificateVerificationDnsRecord?: string;
  /** The subdomains for the domain association. */
  subDomains: SubDomain[];
  certificate?: Certificate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainAssociationSchema: Schema<DomainAssociation> = s.object<DomainAssociation>(
  {
    domainAssociationArn: s.string(),
    domainName: s.string(),
    enableAutoSubDomain: s.boolean(),
    autoSubDomainCreationPatterns: s.optional(s.array(s.string())),
    autoSubDomainIamRole: s.optional(s.string()),
    domainStatus: domainStatusSchema,
    updateStatus: s.optional(s.lazy(() => updateStatusSchema)),
    statusReason: s.string(),
    certificateVerificationDnsRecord: s.optional(s.string()),
    subDomains: s.array(s.lazy(() => subDomainSchema)),
    certificate: s.optional(s.lazy(() => certificateSchema)),
    _keysMap: {
      autoSubDomainIamRole: "autoSubDomainIAMRole",
      certificateVerificationDnsRecord: "certificateVerificationDNSRecord",
    },
  },
  { additionalProperties: s.json() },
);
