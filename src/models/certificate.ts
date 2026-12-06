import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeCertificateSchema, type TypeCertificate } from "./type-certificate.js";

export type Certificate = {
  /**
   * The type of SSL/TLS certificate that you want to use. Specify AMPLIFY_MANAGED to use the
   * default certificate that Amplify provisions for you. Specify CUSTOM to use your own certificate
   * that you have already added to Certificate Manager in your Amazon Web Services account. Make
   * sure you request (or import) the certificate in the US East (N. Virginia) Region (us-east-1).
   * For more information about using ACM, see Importing certificates into Certificate Manager in
   * the ACM User guide.
   */
  type: TypeCertificate;
  /**
   * The Amazon resource name (ARN) for a custom certificate that you have already added to
   * Certificate Manager in your Amazon Web Services account. This field is required only when the
   * certificate type is CUSTOM.
   */
  customCertificateArn?: string;
  /** The DNS record for certificate verification. */
  certificateVerificationDnsRecord?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    type: typeCertificateSchema,
    customCertificateArn: s.optional(s.string()),
    certificateVerificationDnsRecord: s.optional(s.string()),
    _keysMap: {
      certificateVerificationDnsRecord: "certificateVerificationDNSRecord",
    },
  },
  { additionalProperties: s.json() },
);
