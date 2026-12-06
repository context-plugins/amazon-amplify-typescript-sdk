import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appsDomainsRequestUpdateDomainAssociationSchema,
  type AppsDomainsRequestUpdateDomainAssociation,
} from "../models/apps-domains-request-update-domain-association.js";
import { appsDomainsRequestSchema, type AppsDomainsRequest } from "../models/apps-domains-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  createDomainAssociationResultSchema,
  type CreateDomainAssociationResult,
} from "../models/create-domain-association-result.js";
import {
  deleteDomainAssociationResultSchema,
  type DeleteDomainAssociationResult,
} from "../models/delete-domain-association-result.js";
import {
  dependentServiceFailureExceptionSchema,
  type DependentServiceFailureException,
} from "../models/dependent-service-failure-exception.js";
import {
  getDomainAssociationResultSchema,
  type GetDomainAssociationResult,
} from "../models/get-domain-association-result.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listDomainAssociationsResultSchema,
  type ListDomainAssociationsResult,
} from "../models/list-domain-associations-result.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateDomainAssociationResultSchema,
  type UpdateDomainAssociationResult,
} from "../models/update-domain-association-result.js";
import type { Servers } from "../servers.js";

export class Domains {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain Association
   *
   * @remarks
   * Creates a new domain association for an Amplify app. This action associates a custom domain
   * with the Amplify app
   *
   * @returns Success
   *
   * @throws {@link Domains.CreateDomainAssociation2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainAssociation2(
    request: Domains.CreateDomainAssociation2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateDomainAssociationResult, Domains.CreateDomainAssociation2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/domains"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsDomainsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDomainAssociationResultSchema },
        errorFactory: Domains.CreateDomainAssociation2Error,
      },
      options,
    );
  }

  /**
   * Delete Domain Association
   *
   * @remarks
   * Deletes a domain association for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Domains.DeleteDomainAssociationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainAssociation(
    request: Domains.DeleteDomainAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDomainAssociationResult, Domains.DeleteDomainAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apps/{appId}/domains/{domainName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "domainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDomainAssociationResultSchema },
        errorFactory: Domains.DeleteDomainAssociationError,
      },
      options,
    );
  }

  /**
   * Get Domain Association
   *
   * @remarks
   * Returns the domain information for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Domains.GetDomainAssociationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainAssociation(
    request: Domains.GetDomainAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainAssociationResult, Domains.GetDomainAssociationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/domains/{domainName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "domainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainAssociationResultSchema },
        errorFactory: Domains.GetDomainAssociationError,
      },
      options,
    );
  }

  /**
   * List Domain Associations
   *
   * @remarks
   * Returns the domain associations for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Domains.ListDomainAssociations2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainAssociations2(
    request: Domains.ListDomainAssociations2Request,
    options?: RequestOptions,
  ): ApiPromise<ListDomainAssociationsResult, Domains.ListDomainAssociations2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/domains"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainAssociationsResultSchema },
        errorFactory: Domains.ListDomainAssociations2Error,
      },
      options,
    );
  }

  /**
   * Update Domain Association
   *
   * @remarks
   * Creates a new domain association for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Domains.UpdateDomainAssociationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainAssociation(
    request: Domains.UpdateDomainAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainAssociationResult, Domains.UpdateDomainAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/domains/{domainName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "domainName", value: request.domainName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsDomainsRequestUpdateDomainAssociationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainAssociationResultSchema },
        errorFactory: Domains.UpdateDomainAssociationError,
      },
      options,
    );
  }
}

export namespace Domains {
  export type CreateDomainAssociation2Request = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsDomainsRequest;
  };

  export class CreateDomainAssociation2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainAssociation2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 503,
        kind: "dependentServiceFailureException",
        decode: { kind: "json", schema: dependentServiceFailureExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type DeleteDomainAssociationRequest = {
    /** The unique id for an Amplify app. */
    appId: string;
    /** The name of the domain. */
    domainName: string;
  };

  export class DeleteDomainAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainAssociationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 503,
        kind: "dependentServiceFailureException",
        decode: { kind: "json", schema: dependentServiceFailureExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetDomainAssociationRequest = {
    /** The unique id for an Amplify app. */
    appId: string;
    /** The name of the domain. */
    domainName: string;
  };

  export class GetDomainAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainAssociationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListDomainAssociations2Request = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /**
     * A pagination token. Set to null to start listing apps from the start. If non-null, a
     * pagination token is returned in a result. Pass its value in here to list more projects.
     */
    nextToken?: string;
    /** The maximum number of records to list in a single response. */
    maxResults?: number;
  };

  export class ListDomainAssociations2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainAssociations2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateDomainAssociationRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the domain. */
    domainName: string;
    body?: AppsDomainsRequestUpdateDomainAssociation;
  };

  export class UpdateDomainAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainAssociationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 503,
        kind: "dependentServiceFailureException",
        decode: { kind: "json", schema: dependentServiceFailureExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
