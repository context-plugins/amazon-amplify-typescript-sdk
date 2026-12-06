import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The certificate type. Specify AMPLIFY_MANAGED to use the default certificate that Amplify
 * provisions for you. Specify CUSTOM to use your own certificate that you have already added to
 * Certificate Manager in your Amazon Web Services account. Make sure you request (or import) the
 * certificate in the US East (N. Virginia) Region (us-east-1). For more information about using
 * ACM, see Importing certificates into Certificate Manager in the ACM User guide.
 */
export const TypeCertificateSettings = {
  AmplifyManaged: "AMPLIFY_MANAGED",
  Custom: "CUSTOM",
} as const;
export type TypeCertificateSettings =
  | (typeof TypeCertificateSettings)[keyof typeof TypeCertificateSettings]
  | (string & {});

export const typeCertificateSettingsSchema: EnumSchema<TypeCertificateSettings> =
  s.enumOf<TypeCertificateSettings>(TypeCertificateSettings);
