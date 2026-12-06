import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appsBackendenvironmentsRequestSchema,
  type AppsBackendenvironmentsRequest,
} from "../models/apps-backendenvironments-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  createBackendEnvironmentResultSchema,
  type CreateBackendEnvironmentResult,
} from "../models/create-backend-environment-result.js";
import {
  deleteBackendEnvironmentResultSchema,
  type DeleteBackendEnvironmentResult,
} from "../models/delete-backend-environment-result.js";
import {
  dependentServiceFailureExceptionSchema,
  type DependentServiceFailureException,
} from "../models/dependent-service-failure-exception.js";
import {
  getBackendEnvironmentResultSchema,
  type GetBackendEnvironmentResult,
} from "../models/get-backend-environment-result.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listBackendEnvironmentsResultSchema,
  type ListBackendEnvironmentsResult,
} from "../models/list-backend-environments-result.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Backendenvironments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Backend Environment
   *
   * @remarks
   * Creates a new backend environment for an Amplify app. This API is available only to Amplify Gen
   * 1 applications where the backend is created using Amplify Studio or the Amplify command line
   * interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an
   * application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript
   * code.
   *
   * @returns Success
   *
   * @throws {@link Backendenvironments.CreateBackendEnvironmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBackendEnvironment(
    request: Backendenvironments.CreateBackendEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateBackendEnvironmentResult, Backendenvironments.CreateBackendEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/backendenvironments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsBackendenvironmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBackendEnvironmentResultSchema },
        errorFactory: Backendenvironments.CreateBackendEnvironmentError,
      },
      options,
    );
  }

  /**
   * Delete Backend Environment
   *
   * @remarks
   * Deletes a backend environment for an Amplify app. This API is available only to Amplify Gen 1
   * applications where the backend is created using Amplify Studio or the Amplify command line
   * interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an
   * application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript
   * code.
   *
   * @returns Success
   *
   * @throws {@link Backendenvironments.DeleteBackendEnvironmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBackendEnvironment(
    request: Backendenvironments.DeleteBackendEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteBackendEnvironmentResult, Backendenvironments.DeleteBackendEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apps/{appId}/backendenvironments/{environmentName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "environmentName", value: request.environmentName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteBackendEnvironmentResultSchema },
        errorFactory: Backendenvironments.DeleteBackendEnvironmentError,
      },
      options,
    );
  }

  /**
   * Get Backend Environment
   *
   * @remarks
   * Returns a backend environment for an Amplify app. This API is available only to Amplify Gen 1
   * applications where the backend is created using Amplify Studio or the Amplify command line
   * interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an
   * application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript
   * code.
   *
   * @returns Success
   *
   * @throws {@link Backendenvironments.GetBackendEnvironmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBackendEnvironment(
    request: Backendenvironments.GetBackendEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBackendEnvironmentResult, Backendenvironments.GetBackendEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/backendenvironments/{environmentName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "environmentName", value: request.environmentName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBackendEnvironmentResultSchema },
        errorFactory: Backendenvironments.GetBackendEnvironmentError,
      },
      options,
    );
  }

  /**
   * List Backend Environments
   *
   * @remarks
   * Lists the backend environments for an Amplify app. This API is available only to Amplify Gen 1
   * applications where the backend is created using Amplify Studio or the Amplify command line
   * interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an
   * application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript
   * code.
   *
   * @returns Success
   *
   * @throws {@link Backendenvironments.ListBackendEnvironmentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBackendEnvironments(
    request: Backendenvironments.ListBackendEnvironmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBackendEnvironmentsResult, Backendenvironments.ListBackendEnvironmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/backendenvironments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [
          { name: "environmentName", value: request.environmentName, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBackendEnvironmentsResultSchema },
        errorFactory: Backendenvironments.ListBackendEnvironmentsError,
      },
      options,
    );
  }
}

export namespace Backendenvironments {
  export type CreateBackendEnvironmentRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsBackendenvironmentsRequest;
  };

  export class CreateBackendEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBackendEnvironmentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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

  export type DeleteBackendEnvironmentRequest = {
    /** The unique ID of an Amplify app. */
    appId: string;
    /** The name of a backend environment of an Amplify app. */
    environmentName: string;
  };

  export class DeleteBackendEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"dependentServiceFailureException", DependentServiceFailureException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBackendEnvironmentError> = [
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

  export type GetBackendEnvironmentRequest = {
    /** The unique id for an Amplify app. */
    appId: string;
    /** The name for the backend environment. */
    environmentName: string;
  };

  export class GetBackendEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBackendEnvironmentError> = [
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

  export type ListBackendEnvironmentsRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the backend environment */
    environmentName?: string;
    /**
     * A pagination token. Set to null to start listing backend environments from the start. If a
     * non-null pagination token is returned in a result, pass its value in here to list more
     * backend environments.
     */
    nextToken?: string;
    /** The maximum number of records to list in a single response. */
    maxResults?: number;
  };

  export class ListBackendEnvironmentsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBackendEnvironmentsError> = [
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
}
