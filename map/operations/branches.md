<!-- Generated file — do not edit; regenerated with the SDK. -->

# Branches — operations

Accessor: `client.branches` · Source: `src/resources/branches.ts` · 5 operations · Request and error types: namespace `Branches`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-amplify`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBranch2

- **Signature**: `createBranch2(request: Branches.CreateBranch2Request, options?: RequestOptions): ApiPromise<CreateBranchResult, Branches.CreateBranch2Error>`
- **Wire**: `POST /apps/{appId}/branches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBranchResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Branches.CreateBranch2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branches.CreateBranch2Request` (2):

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

### deleteBranch

- **Signature**: `deleteBranch(request: Branches.DeleteBranchRequest, options?: RequestOptions): ApiPromise<DeleteBranchResult, Branches.DeleteBranchError>`
- **Wire**: `DELETE /apps/{appId}/branches/{branchName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteBranchResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Branches.DeleteBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branches.DeleteBranchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBranchResult` | `deleteBranchResultSchema` | `src/models/delete-branch-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getBranch

- **Signature**: `getBranch(request: Branches.GetBranchRequest, options?: RequestOptions): ApiPromise<GetBranchResult, Branches.GetBranchError>`
- **Wire**: `GET /apps/{appId}/branches/{branchName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBranchResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Branches.GetBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branches.GetBranchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBranchResult` | `getBranchResultSchema` | `src/models/get-branch-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listBranches2

- **Signature**: `listBranches2(request: Branches.ListBranches2Request, options?: RequestOptions): ApiPromise<ListBranchesResult, Branches.ListBranches2Error>`
- **Wire**: `GET /apps/{appId}/branches`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBranchesResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Branches.ListBranches2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branches.ListBranches2Request` (3):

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

### updateBranch

- **Signature**: `updateBranch(request: Branches.UpdateBranchRequest, options?: RequestOptions): ApiPromise<UpdateBranchResult, Branches.UpdateBranchError>`
- **Wire**: `POST /apps/{appId}/branches/{branchName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBranchResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Branches.UpdateBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branches.UpdateBranchRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `body` | `body` | `AppsBranchesRequestUpdateBranch` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsBranchesRequestUpdateBranch` | `appsBranchesRequestUpdateBranchSchema` | `src/models/apps-branches-request-update-branch.ts` |
| `UpdateBranchResult` | `updateBranchResultSchema` | `src/models/update-branch-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

