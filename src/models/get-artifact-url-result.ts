import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetArtifactUrlResult = {
  /** The unique ID for an artifact. */
  artifactId: string;
  /** The presigned URL for the artifact. */
  artifactUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getArtifactUrlResultSchema: Schema<GetArtifactUrlResult> = s.object<GetArtifactUrlResult>(
  {
    artifactId: s.string(),
    artifactUrl: s.string(),
  },
  { additionalProperties: s.json() },
);
