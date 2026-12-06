<!-- Generated file — do not edit; regenerated with the SDK. -->

# Apps — operations

Accessor: `client.apps` · Source: `src/resources/apps.ts` · 9 operations · Request and error types: namespace `Apps`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-amplify`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApp

- **Signature**: `createApp(request?: Apps.CreateAppRequest, options?: RequestOptions): ApiPromise<CreateAppResult, Apps.CreateAppError>`
- **Wire**: `POST /apps`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAppResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.CreateAppError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.CreateAppRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AppsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsRequest` | `appsRequestSchema` | `src/models/apps-request.ts` |
| `CreateAppResult` | `createAppResultSchema` | `src/models/create-app-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createBranch

- **Signature**: `createBranch(request: Apps.CreateBranchRequest, options?: RequestOptions): ApiPromise<CreateBranchResult, Apps.CreateBranchError>`
- **Wire**: `POST /apps/{appId}/branches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBranchResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.CreateBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.CreateBranchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `body` | `body` | `AppsBranchesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsBranchesRequest` | `appsBranchesRequestSchema` | `src/models/apps-branches-request.ts` |
| `CreateBranchResult` | `createBranchResultSchema` | `src/models/create-branch-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### createDomainAssociation

- **Signature**: `createDomainAssociation(request: Apps.CreateDomainAssociationRequest, options?: RequestOptions): ApiPromise<CreateDomainAssociationResult, Apps.CreateDomainAssociationError>`
- **Wire**: `POST /apps/{appId}/domains`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainAssociationResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.CreateDomainAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.CreateDomainAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `body` | `body` | `AppsDomainsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsDomainsRequest` | `appsDomainsRequestSchema` | `src/models/apps-domains-request.ts` |
| `CreateDomainAssociationResult` | `createDomainAssociationResultSchema` | `src/models/create-domain-association-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteApp

- **Signature**: `deleteApp(request: Apps.DeleteAppRequest, options?: RequestOptions): ApiPromise<DeleteAppResult, Apps.DeleteAppError>`
- **Wire**: `DELETE /apps/{appId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAppResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.DeleteAppError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.DeleteAppRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAppResult` | `deleteAppResultSchema` | `src/models/delete-app-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getApp

- **Signature**: `getApp(request: Apps.GetAppRequest, options?: RequestOptions): ApiPromise<GetAppResult, Apps.GetAppError>`
- **Wire**: `GET /apps/{appId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAppResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.GetAppError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.GetAppRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAppResult` | `getAppResultSchema` | `src/models/get-app-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listApps

- **Signature**: `listApps(request?: Apps.ListAppsRequest, options?: RequestOptions): ApiPromise<ListAppsResult, Apps.ListAppsError>`
- **Wire**: `GET /apps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAppsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.ListAppsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.ListAppsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAppsResult` | `listAppsResultSchema` | `src/models/list-apps-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listBranches

- **Signature**: `listBranches(request: Apps.ListBranchesRequest, options?: RequestOptions): ApiPromise<ListBranchesResult, Apps.ListBranchesError>`
- **Wire**: `GET /apps/{appId}/branches`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBranchesResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.ListBranchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.ListBranchesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBranchesResult` | `listBranchesResultSchema` | `src/models/list-branches-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listDomainAssociations

- **Signature**: `listDomainAssociations(request: Apps.ListDomainAssociationsRequest, options?: RequestOptions): ApiPromise<ListDomainAssociationsResult, Apps.ListDomainAssociationsError>`
- **Wire**: `GET /apps/{appId}/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainAssociationsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.ListDomainAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.ListDomainAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDomainAssociationsResult` | `listDomainAssociationsResultSchema` | `src/models/list-domain-associations-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateApp

- **Signature**: `updateApp(request: Apps.UpdateAppRequest, options?: RequestOptions): ApiPromise<UpdateAppResult, Apps.UpdateAppError>`
- **Wire**: `POST /apps/{appId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAppResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Apps.UpdateAppError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Apps.UpdateAppRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `body` | `body` | `AppsRequestUpdateApp` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsRequestUpdateApp` | `appsRequestUpdateAppSchema` | `src/models/apps-request-update-app.ts` |
| `UpdateAppResult` | `updateAppResultSchema` | `src/models/update-app-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

