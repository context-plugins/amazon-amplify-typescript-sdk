import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainAssociationSchema, type DomainAssociation } from "./domain-association.js";

export type DeleteDomainAssociationResult = {
  domainAssociation: DomainAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDomainAssociationResultSchema: Schema<DeleteDomainAssociationResult> =
  s.object<DeleteDomainAssociationResult>(
    {
      domainAssociation: domainAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
