import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { appsBranchesRequestSchema, type AppsBranchesRequest } from "../models/apps-branches-request.js";
import { appsDomainsRequestSchema, type AppsDomainsRequest } from "../models/apps-domains-request.js";
import { appsRequestUpdateAppSchema, type AppsRequestUpdateApp } from "../models/apps-request-update-app.js";
import { appsRequestSchema, type AppsRequest } from "../models/apps-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { createAppResultSchema, type CreateAppResult } from "../models/create-app-result.js";
import { createBranchResultSchema, type CreateBranchResult } from "../models/create-branch-result.js";
import {
  createDomainAssociationResultSchema,
  type CreateDomainAssociationResult,
} from "../models/create-domain-association-result.js";
import { deleteAppResultSchema, type DeleteAppResult } from "../models/delete-app-result.js";
import {
  dependentServiceFailureExceptionSchema,
  type DependentServiceFailureException,
} from "../models/dependent-service-failure-exception.js";
import { getAppResultSchema, type GetAppResult } from "../models/get-app-result.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { listAppsResultSchema, type ListAppsResult } from "../models/list-apps-result.js";
import { listBranchesResultSchema, type ListBranchesResult } from "../models/list-branches-result.js";
import {
  listDomainAssociationsResultSchema,
  type ListDomainAssociationsResult,
} from "../models/list-domain-associations-result.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateAppResultSchema, type UpdateAppResult } from "../models/update-app-result.js";
import type { Servers } from "../servers.js";

export class Apps {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create App
   *
   * @remarks
   * Creates a new Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Apps.CreateAppError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApp(
    request: Apps.CreateAppRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAppResult, Apps.CreateAppError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => appsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createAppResultSchema },
        errorFactory: Apps.CreateAppError,
      },
      options,
    );
  }

  /**
   * Create Branch
   *
   * @remarks
   * Creates a new branch for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Apps.CreateBranchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBranch(
    request: Apps.CreateBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateBranchResult, Apps.CreateBranchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/branches"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsBranchesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBranchResultSchema },
        errorFactory: Apps.CreateBranchError,
      },
      options,
    );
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
   * @throws {@link Apps.CreateDomainAssociationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainAssociation(
    request: Apps.CreateDomainAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDomainAssociationResult, Apps.CreateDomainAssociationError> {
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
        errorFactory: Apps.CreateDomainAssociationError,
      },
      options,
    );
  }

  /**
   * Delete App
   *
   * @remarks
   * Deletes an existing Amplify app specified by an app ID.
   *
   * @returns Success
   *
   * @throws {@link Apps.DeleteAppError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApp(
    request: Apps.DeleteAppRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAppResult, Apps.DeleteAppError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apps/{appId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAppResultSchema },
        errorFactory: Apps.DeleteAppError,
      },
      options,
    );
  }

  /**
   * Get App
   *
   * @remarks
   * Returns an existing Amplify app specified by an app ID.
   *
   * @returns Success
   *
   * @throws {@link Apps.GetAppError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApp(request: Apps.GetAppRequest, options?: RequestOptions): ApiPromise<GetAppResult, Apps.GetAppError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAppResultSchema },
        errorFactory: Apps.GetAppError,
      },
      options,
    );
  }

  /**
   * List Apps
   *
   * @remarks
   * Returns a list of the existing Amplify apps.
   *
   * @returns Success
   *
   * @throws {@link Apps.ListAppsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApps(
    request: Apps.ListAppsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAppsResult, Apps.ListAppsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAppsResultSchema },
        errorFactory: Apps.ListAppsError,
      },
      options,
    );
  }

  /**
   * List Branches
   *
   * @remarks
   * Lists the branches of an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Apps.ListBranchesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBranches(
    request: Apps.ListBranchesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBranchesResult, Apps.ListBranchesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/branches"),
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
        success: { kind: "json", schema: listBranchesResultSchema },
        errorFactory: Apps.ListBranchesError,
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
   * @throws {@link Apps.ListDomainAssociationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainAssociations(
    request: Apps.ListDomainAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDomainAssociationsResult, Apps.ListDomainAssociationsError> {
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
        errorFactory: Apps.ListDomainAssociationsError,
      },
      options,
    );
  }

  /**
   * Update App
   *
   * @remarks
   * Updates an existing Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Apps.UpdateAppError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApp(
    request: Apps.UpdateAppRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAppResult, Apps.UpdateAppError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsRequestUpdateAppSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAppResultSchema },
        errorFactory: Apps.UpdateAppError,
      },
      options,
    );
  }
}

export namespace Apps {
  export type CreateAppRequest = {
    body?: AppsRequest;
  };

  export class CreateAppError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAppError> = [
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
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type CreateBranchRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsBranchesRequest;
  };

  export class CreateBranchError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBranchError> = [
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

  export type CreateDomainAssociationRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsDomainsRequest;
  };

  export class CreateDomainAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainAssociationError> = [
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

  export type DeleteAppRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
  };

  export class DeleteAppError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAppError> = [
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

  export type GetAppRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
  };

  export class GetAppError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAppError> = [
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

  export type ListAppsRequest = {
    /**
     * A pagination token. If non-null, the pagination token is returned in a result. Pass its value
     * in another request to retrieve more entries.
     */
    nextToken?: string;
    /** The maximum number of records to list in a single response. */
    maxResults?: number;
  };

  export class ListAppsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAppsError> = [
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

  export type ListBranchesRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /**
     * A pagination token. Set to null to start listing branches from the start. If a non-null
     * pagination token is returned in a result, pass its value in here to list more branches.
     */
    nextToken?: string;
    /** The maximum number of records to list in a single response. */
    maxResults?: number;
  };

  export class ListBranchesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBranchesError> = [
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

  export type ListDomainAssociationsRequest = {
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

  export class ListDomainAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainAssociationsError> = [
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

  export type UpdateAppRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsRequestUpdateApp;
  };

  export class UpdateAppError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAppError> = [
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
}
