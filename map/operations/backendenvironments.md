<!-- Generated file — do not edit; regenerated with the SDK. -->

# Backendenvironments — operations

Accessor: `client.backendenvironments` · Source: `src/resources/backendenvironments.ts` · 4 operations · Request and error types: namespace `Backendenvironments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-amplify`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBackendEnvironment

- **Signature**: `createBackendEnvironment(request: Backendenvironments.CreateBackendEnvironmentRequest, options?: RequestOptions): ApiPromise<CreateBackendEnvironmentResult, Backendenvironments.CreateBackendEnvironmentError>`
- **Wire**: `POST /apps/{appId}/backendenvironments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBackendEnvironmentResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Backendenvironments.CreateBackendEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backendenvironments.CreateBackendEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `body` | `body` | `AppsBackendenvironmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsBackendenvironmentsRequest` | `appsBackendenvironmentsRequestSchema` | `src/models/apps-backendenvironments-request.ts` |
| `CreateBackendEnvironmentResult` | `createBackendEnvironmentResultSchema` | `src/models/create-backend-environment-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteBackendEnvironment

- **Signature**: `deleteBackendEnvironment(request: Backendenvironments.DeleteBackendEnvironmentRequest, options?: RequestOptions): ApiPromise<DeleteBackendEnvironmentResult, Backendenvironments.DeleteBackendEnvironmentError>`
- **Wire**: `DELETE /apps/{appId}/backendenvironments/{environmentName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteBackendEnvironmentResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Backendenvironments.DeleteBackendEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backendenvironments.DeleteBackendEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `environmentName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBackendEnvironmentResult` | `deleteBackendEnvironmentResultSchema` | `src/models/delete-backend-environment-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getBackendEnvironment

- **Signature**: `getBackendEnvironment(request: Backendenvironments.GetBackendEnvironmentRequest, options?: RequestOptions): ApiPromise<GetBackendEnvironmentResult, Backendenvironments.GetBackendEnvironmentError>`
- **Wire**: `GET /apps/{appId}/backendenvironments/{environmentName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBackendEnvironmentResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Backendenvironments.GetBackendEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backendenvironments.GetBackendEnvironmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `environmentName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBackendEnvironmentResult` | `getBackendEnvironmentResultSchema` | `src/models/get-backend-environment-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listBackendEnvironments

- **Signature**: `listBackendEnvironments(request: Backendenvironments.ListBackendEnvironmentsRequest, options?: RequestOptions): ApiPromise<ListBackendEnvironmentsResult, Backendenvironments.ListBackendEnvironmentsError>`
- **Wire**: `GET /apps/{appId}/backendenvironments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBackendEnvironmentsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Backendenvironments.ListBackendEnvironmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Backendenvironments.ListBackendEnvironmentsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `environmentName` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBackendEnvironmentsResult` | `listBackendEnvironmentsResultSchema` | `src/models/list-backend-environments-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

