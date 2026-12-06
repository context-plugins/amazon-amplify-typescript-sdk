import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeCertificateSettingsSchema, type TypeCertificateSettings } from "./type-certificate-settings.js";

export type CertificateSettings = {
  /**
   * The certificate type. Specify AMPLIFY_MANAGED to use the default certificate that Amplify
   * provisions for you. Specify CUSTOM to use your own certificate that you have already added to
   * Certificate Manager in your Amazon Web Services account. Make sure you request (or import) the
   * certificate in the US East (N. Virginia) Region (us-east-1). For more information about using
   * ACM, see Importing certificates into Certificate Manager in the ACM User guide.
   */
  type: TypeCertificateSettings;
  /**
   * The Amazon resource name (ARN) for the custom certificate that you have already added to
   * Certificate Manager in your Amazon Web Services account. This field is required only when the
   * certificate type is CUSTOM.
   */
  customCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSettingsSchema: Schema<CertificateSettings> = s.object<CertificateSettings>(
  {
    type: typeCertificateSettingsSchema,
    customCertificateArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
