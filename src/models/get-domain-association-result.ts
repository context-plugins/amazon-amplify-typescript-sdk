import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainAssociationSchema, type DomainAssociation } from "./domain-association.js";

export type GetDomainAssociationResult = {
  domainAssociation: DomainAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainAssociationResultSchema: Schema<GetDomainAssociationResult> =
  s.object<GetDomainAssociationResult>(
    {
      domainAssociation: domainAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
