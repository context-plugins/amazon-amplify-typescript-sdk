import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appsBranchesRequestUpdateBranchSchema,
  type AppsBranchesRequestUpdateBranch,
} from "../models/apps-branches-request-update-branch.js";
import { appsBranchesRequestSchema, type AppsBranchesRequest } from "../models/apps-branches-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { createBranchResultSchema, type CreateBranchResult } from "../models/create-branch-result.js";
import { deleteBranchResultSchema, type DeleteBranchResult } from "../models/delete-branch-result.js";
import {
  dependentServiceFailureExceptionSchema,
  type DependentServiceFailureException,
} from "../models/dependent-service-failure-exception.js";
import { getBranchResultSchema, type GetBranchResult } from "../models/get-branch-result.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { listBranchesResultSchema, type ListBranchesResult } from "../models/list-branches-result.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateBranchResultSchema, type UpdateBranchResult } from "../models/update-branch-result.js";
import type { Servers } from "../servers.js";

export class Branches {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Branch
   *
   * @remarks
   * Creates a new branch for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Branches.CreateBranch2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBranch2(
    request: Branches.CreateBranch2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateBranchResult, Branches.CreateBranch2Error> {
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
        errorFactory: Branches.CreateBranch2Error,
      },
      options,
    );
  }

  /**
   * Delete Branch
   *
   * @remarks
   * Deletes a branch for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Branches.DeleteBranchError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBranch(
    request: Branches.DeleteBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteBranchResult, Branches.DeleteBranchError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteBranchResultSchema },
        errorFactory: Branches.DeleteBranchError,
      },
      options,
    );
  }

  /**
   * Get Branch
   *
   * @remarks
   * Returns a branch for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Branches.GetBranchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBranch(
    request: Branches.GetBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBranchResult, Branches.GetBranchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBranchResultSchema },
        errorFactory: Branches.GetBranchError,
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
   * @throws {@link Branches.ListBranches2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBranches2(
    request: Branches.ListBranches2Request,
    options?: RequestOptions,
  ): ApiPromise<ListBranchesResult, Branches.ListBranches2Error> {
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
        errorFactory: Branches.ListBranches2Error,
      },
      options,
    );
  }

  /**
   * Update Branch
   *
   * @remarks
   * Updates a branch for an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Branches.UpdateBranchError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBranch(
    request: Branches.UpdateBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateBranchResult, Branches.UpdateBranchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsBranchesRequestUpdateBranchSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBranchResultSchema },
        errorFactory: Branches.UpdateBranchError,
      },
      options,
    );
  }
}

export namespace Branches {
  export type CreateBranch2Request = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsBranchesRequest;
  };

  export class CreateBranch2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBranch2Error> = [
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

  export type DeleteBranchRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch. */
    branchName: string;
  };

  export class DeleteBranchError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBranchError> = [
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

  export type GetBranchRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch. */
    branchName: string;
  };

  export class GetBranchError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBranchError> = [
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

  export type ListBranches2Request = {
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

  export class ListBranches2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBranches2Error> = [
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

  export type UpdateBranchRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch. */
    branchName: string;
    body?: AppsBranchesRequestUpdateBranch;
  };

  export class UpdateBranchError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBranchError> = [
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
