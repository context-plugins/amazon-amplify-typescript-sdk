# Reference

> Source: [AmazonAmplifyClient](src/client.ts)

## Apps

> Source: [Apps](src/resources/apps.ts)

<details>
<summary><code>createApp(request?: Apps.CreateAppRequest, options?: RequestOptions): ApiPromise&lt;CreateAppResult, Apps.CreateAppError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.createApp();
  // TODO: Handle 'response' of type CreateAppResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.CreateAppError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.createApp().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAppResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AppsRequest](src/models/apps-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.createApp(request)`

- **OnSuccess**: <code>[CreateAppResult](src/models/create-app-result.ts)</code>
- **OnError**: throws <code>[Apps.CreateAppError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.createApp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAppResult, Apps.CreateAppError&gt;</code>, with `result.value` of type <code>[CreateAppResult](src/models/create-app-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBranch(request: Apps.CreateBranchRequest, options?: RequestOptions): ApiPromise&lt;CreateBranchResult, Apps.CreateBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new branch for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.createBranch({ appId: "some example string" });
  // TODO: Handle 'response' of type CreateBranchResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.CreateBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.createBranch({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBranchResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsBranchesRequest](src/models/apps-branches-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.createBranch(request)`

- **OnSuccess**: <code>[CreateBranchResult](src/models/create-branch-result.ts)</code>
- **OnError**: throws <code>[Apps.CreateBranchError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.createBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBranchResult, Apps.CreateBranchError&gt;</code>, with `result.value` of type <code>[CreateBranchResult](src/models/create-branch-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDomainAssociation(request: Apps.CreateDomainAssociationRequest, options?: RequestOptions): ApiPromise&lt;CreateDomainAssociationResult, Apps.CreateDomainAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new domain association for an Amplify app. This action associates a custom domain with the Amplify app

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.createDomainAssociation({ appId: "some example string" });
  // TODO: Handle 'response' of type CreateDomainAssociationResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.CreateDomainAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.createDomainAssociation({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainAssociationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsDomainsRequest](src/models/apps-domains-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.createDomainAssociation(request)`

- **OnSuccess**: <code>[CreateDomainAssociationResult](src/models/create-domain-association-result.ts)</code>
- **OnError**: throws <code>[Apps.CreateDomainAssociationError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.createDomainAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainAssociationResult, Apps.CreateDomainAssociationError&gt;</code>, with `result.value` of type <code>[CreateDomainAssociationResult](src/models/create-domain-association-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApp(request: Apps.DeleteAppRequest, options?: RequestOptions): ApiPromise&lt;DeleteAppResult, Apps.DeleteAppError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing Amplify app specified by an app ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.deleteApp({ appId: "some example string" });
  // TODO: Handle 'response' of type DeleteAppResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.DeleteAppError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.deleteApp({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAppResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.deleteApp(request)`

- **OnSuccess**: <code>[DeleteAppResult](src/models/delete-app-result.ts)</code>
- **OnError**: throws <code>[Apps.DeleteAppError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.deleteApp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAppResult, Apps.DeleteAppError&gt;</code>, with `result.value` of type <code>[DeleteAppResult](src/models/delete-app-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApp(request: Apps.GetAppRequest, options?: RequestOptions): ApiPromise&lt;GetAppResult, Apps.GetAppError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an existing Amplify app specified by an app ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.getApp({ appId: "some example string" });
  // TODO: Handle 'response' of type GetAppResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.GetAppError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.getApp({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAppResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.getApp(request)`

- **OnSuccess**: <code>[GetAppResult](src/models/get-app-result.ts)</code>
- **OnError**: throws <code>[Apps.GetAppError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.getApp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAppResult, Apps.GetAppError&gt;</code>, with `result.value` of type <code>[GetAppResult](src/models/get-app-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApps(request?: Apps.ListAppsRequest, options?: RequestOptions): ApiPromise&lt;ListAppsResult, Apps.ListAppsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the existing Amplify apps.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.listApps();
  // TODO: Handle 'response' of type ListAppsResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.ListAppsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.listApps().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAppsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A pagination token. If non-null, the pagination token is returned in a result. Pass its value in another request to retrieve more entries. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.listApps(request)`

- **OnSuccess**: <code>[ListAppsResult](src/models/list-apps-result.ts)</code>
- **OnError**: throws <code>[Apps.ListAppsError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.listApps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAppsResult, Apps.ListAppsError&gt;</code>, with `result.value` of type <code>[ListAppsResult](src/models/list-apps-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBranches(request: Apps.ListBranchesRequest, options?: RequestOptions): ApiPromise&lt;ListBranchesResult, Apps.ListBranchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the branches of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.listBranches({ appId: "some example string" });
  // TODO: Handle 'response' of type ListBranchesResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.ListBranchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.listBranches({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBranchesResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing branches from the start. If a non-null pagination token is returned in a result, pass its value in here to list more branches. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.listBranches(request)`

- **OnSuccess**: <code>[ListBranchesResult](src/models/list-branches-result.ts)</code>
- **OnError**: throws <code>[Apps.ListBranchesError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.listBranches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBranchesResult, Apps.ListBranchesError&gt;</code>, with `result.value` of type <code>[ListBranchesResult](src/models/list-branches-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainAssociations(request: Apps.ListDomainAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListDomainAssociationsResult, Apps.ListDomainAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the domain associations for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.listDomainAssociations({ appId: "some example string" });
  // TODO: Handle 'response' of type ListDomainAssociationsResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.ListDomainAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.listDomainAssociations({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainAssociationsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing apps from the start. If non-null, a pagination token is returned in a result. Pass its value in here to list more projects. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.listDomainAssociations(request)`

- **OnSuccess**: <code>[ListDomainAssociationsResult](src/models/list-domain-associations-result.ts)</code>
- **OnError**: throws <code>[Apps.ListDomainAssociationsError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.listDomainAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainAssociationsResult, Apps.ListDomainAssociationsError&gt;</code>, with `result.value` of type <code>[ListDomainAssociationsResult](src/models/list-domain-associations-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApp(request: Apps.UpdateAppRequest, options?: RequestOptions): ApiPromise&lt;UpdateAppResult, Apps.UpdateAppError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.apps.updateApp({ appId: "some example string" });
  // TODO: Handle 'response' of type UpdateAppResult
} catch (err) {
  // TODO: Handle 'err' of type Apps.UpdateAppError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.apps.updateApp({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAppResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsRequestUpdateApp](src/models/apps-request-update-app.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.apps.updateApp(request)`

- **OnSuccess**: <code>[UpdateAppResult](src/models/update-app-result.ts)</code>
- **OnError**: throws <code>[Apps.UpdateAppError](src/resources/apps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.apps.updateApp(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAppResult, Apps.UpdateAppError&gt;</code>, with `result.value` of type <code>[UpdateAppResult](src/models/update-app-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Backendenvironments

> Source: [Backendenvironments](src/resources/backendenvironments.ts)

<details>
<summary><code>createBackendEnvironment(request: Backendenvironments.CreateBackendEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;CreateBackendEnvironmentResult, Backendenvironments.CreateBackendEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new backend environment for an Amplify app. This API is available only to Amplify Gen 1 applications where the backend is created using Amplify Studio or the Amplify command line interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.backendenvironments.createBackendEnvironment({
    appId: "some example string",
  });
  // TODO: Handle 'response' of type CreateBackendEnvironmentResult
} catch (err) {
  // TODO: Handle 'err' of type Backendenvironments.CreateBackendEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backendenvironments
  .createBackendEnvironment({ appId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBackendEnvironmentResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsBackendenvironmentsRequest](src/models/apps-backendenvironments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backendenvironments.createBackendEnvironment(request)`

- **OnSuccess**: <code>[CreateBackendEnvironmentResult](src/models/create-backend-environment-result.ts)</code>
- **OnError**: throws <code>[Backendenvironments.CreateBackendEnvironmentError](src/resources/backendenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backendenvironments.createBackendEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBackendEnvironmentResult, Backendenvironments.CreateBackendEnvironmentError&gt;</code>, with `result.value` of type <code>[CreateBackendEnvironmentResult](src/models/create-backend-environment-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBackendEnvironment(request: Backendenvironments.DeleteBackendEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;DeleteBackendEnvironmentResult, Backendenvironments.DeleteBackendEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a backend environment for an Amplify app. This API is available only to Amplify Gen 1 applications where the backend is created using Amplify Studio or the Amplify command line interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.backendenvironments.deleteBackendEnvironment({
    appId: "some example string",
    environmentName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteBackendEnvironmentResult
} catch (err) {
  // TODO: Handle 'err' of type Backendenvironments.DeleteBackendEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backendenvironments
  .deleteBackendEnvironment({ appId: "some example string", environmentName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteBackendEnvironmentResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID of an Amplify app. |
| <code>environmentName</code> | <code>string</code> | The name of a backend environment of an Amplify app. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backendenvironments.deleteBackendEnvironment(request)`

- **OnSuccess**: <code>[DeleteBackendEnvironmentResult](src/models/delete-backend-environment-result.ts)</code>
- **OnError**: throws <code>[Backendenvironments.DeleteBackendEnvironmentError](src/resources/backendenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backendenvironments.deleteBackendEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteBackendEnvironmentResult, Backendenvironments.DeleteBackendEnvironmentError&gt;</code>, with `result.value` of type <code>[DeleteBackendEnvironmentResult](src/models/delete-backend-environment-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBackendEnvironment(request: Backendenvironments.GetBackendEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;GetBackendEnvironmentResult, Backendenvironments.GetBackendEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a backend environment for an Amplify app. This API is available only to Amplify Gen 1 applications where the backend is created using Amplify Studio or the Amplify command line interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.backendenvironments.getBackendEnvironment({
    appId: "some example string",
    environmentName: "some example string",
  });
  // TODO: Handle 'response' of type GetBackendEnvironmentResult
} catch (err) {
  // TODO: Handle 'err' of type Backendenvironments.GetBackendEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backendenvironments
  .getBackendEnvironment({ appId: "some example string", environmentName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBackendEnvironmentResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique id for an Amplify app. |
| <code>environmentName</code> | <code>string</code> | The name for the backend environment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backendenvironments.getBackendEnvironment(request)`

- **OnSuccess**: <code>[GetBackendEnvironmentResult](src/models/get-backend-environment-result.ts)</code>
- **OnError**: throws <code>[Backendenvironments.GetBackendEnvironmentError](src/resources/backendenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backendenvironments.getBackendEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBackendEnvironmentResult, Backendenvironments.GetBackendEnvironmentError&gt;</code>, with `result.value` of type <code>[GetBackendEnvironmentResult](src/models/get-backend-environment-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBackendEnvironments(request: Backendenvironments.ListBackendEnvironmentsRequest, options?: RequestOptions): ApiPromise&lt;ListBackendEnvironmentsResult, Backendenvironments.ListBackendEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the backend environments for an Amplify app. This API is available only to Amplify Gen 1 applications where the backend is created using Amplify Studio or the Amplify command line interface (CLI). This API isn’t available to Amplify Gen 2 applications. When you deploy an application with Amplify Gen 2, you provision the app's backend infrastructure using Typescript code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.backendenvironments.listBackendEnvironments({ appId: "some example string" });
  // TODO: Handle 'response' of type ListBackendEnvironmentsResult
} catch (err) {
  // TODO: Handle 'err' of type Backendenvironments.ListBackendEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.backendenvironments
  .listBackendEnvironments({ appId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBackendEnvironmentsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>environmentName?</code> | <code>string</code> | The name of the backend environment |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing backend environments from the start. If a non-null pagination token is returned in a result, pass its value in here to list more backend environments. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.backendenvironments.listBackendEnvironments(request)`

- **OnSuccess**: <code>[ListBackendEnvironmentsResult](src/models/list-backend-environments-result.ts)</code>
- **OnError**: throws <code>[Backendenvironments.ListBackendEnvironmentsError](src/resources/backendenvironments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.backendenvironments.listBackendEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBackendEnvironmentsResult, Backendenvironments.ListBackendEnvironmentsError&gt;</code>, with `result.value` of type <code>[ListBackendEnvironmentsResult](src/models/list-backend-environments-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Branches

> Source: [Branches](src/resources/branches.ts)

<details>
<summary><code>createBranch2(request: Branches.CreateBranch2Request, options?: RequestOptions): ApiPromise&lt;CreateBranchResult, Branches.CreateBranch2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new branch for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.branches.createBranch2({ appId: "some example string" });
  // TODO: Handle 'response' of type CreateBranchResult
} catch (err) {
  // TODO: Handle 'err' of type Branches.CreateBranch2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branches.createBranch2({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBranchResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsBranchesRequest](src/models/apps-branches-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branches.createBranch2(request)`

- **OnSuccess**: <code>[CreateBranchResult](src/models/create-branch-result.ts)</code>
- **OnError**: throws <code>[Branches.CreateBranch2Error](src/resources/branches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branches.createBranch2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBranchResult, Branches.CreateBranch2Error&gt;</code>, with `result.value` of type <code>[CreateBranchResult](src/models/create-branch-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBranch(request: Branches.DeleteBranchRequest, options?: RequestOptions): ApiPromise&lt;DeleteBranchResult, Branches.DeleteBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a branch for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.branches.deleteBranch({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteBranchResult
} catch (err) {
  // TODO: Handle 'err' of type Branches.DeleteBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branches
  .deleteBranch({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteBranchResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branches.deleteBranch(request)`

- **OnSuccess**: <code>[DeleteBranchResult](src/models/delete-branch-result.ts)</code>
- **OnError**: throws <code>[Branches.DeleteBranchError](src/resources/branches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branches.deleteBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteBranchResult, Branches.DeleteBranchError&gt;</code>, with `result.value` of type <code>[DeleteBranchResult](src/models/delete-branch-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBranch(request: Branches.GetBranchRequest, options?: RequestOptions): ApiPromise&lt;GetBranchResult, Branches.GetBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a branch for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.branches.getBranch({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type GetBranchResult
} catch (err) {
  // TODO: Handle 'err' of type Branches.GetBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branches
  .getBranch({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBranchResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branches.getBranch(request)`

- **OnSuccess**: <code>[GetBranchResult](src/models/get-branch-result.ts)</code>
- **OnError**: throws <code>[Branches.GetBranchError](src/resources/branches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branches.getBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBranchResult, Branches.GetBranchError&gt;</code>, with `result.value` of type <code>[GetBranchResult](src/models/get-branch-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBranches2(request: Branches.ListBranches2Request, options?: RequestOptions): ApiPromise&lt;ListBranchesResult, Branches.ListBranches2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the branches of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.branches.listBranches2({ appId: "some example string" });
  // TODO: Handle 'response' of type ListBranchesResult
} catch (err) {
  // TODO: Handle 'err' of type Branches.ListBranches2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branches.listBranches2({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBranchesResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing branches from the start. If a non-null pagination token is returned in a result, pass its value in here to list more branches. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branches.listBranches2(request)`

- **OnSuccess**: <code>[ListBranchesResult](src/models/list-branches-result.ts)</code>
- **OnError**: throws <code>[Branches.ListBranches2Error](src/resources/branches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branches.listBranches2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBranchesResult, Branches.ListBranches2Error&gt;</code>, with `result.value` of type <code>[ListBranchesResult](src/models/list-branches-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBranch(request: Branches.UpdateBranchRequest, options?: RequestOptions): ApiPromise&lt;UpdateBranchResult, Branches.UpdateBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a branch for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.branches.updateBranch({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateBranchResult
} catch (err) {
  // TODO: Handle 'err' of type Branches.UpdateBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branches
  .updateBranch({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBranchResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch. |
| <code>body?</code> | <code>[AppsBranchesRequestUpdateBranch](src/models/apps-branches-request-update-branch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branches.updateBranch(request)`

- **OnSuccess**: <code>[UpdateBranchResult](src/models/update-branch-result.ts)</code>
- **OnError**: throws <code>[Branches.UpdateBranchError](src/resources/branches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branches.updateBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBranchResult, Branches.UpdateBranchError&gt;</code>, with `result.value` of type <code>[UpdateBranchResult](src/models/update-branch-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Domains

> Source: [Domains](src/resources/domains.ts)

<details>
<summary><code>createDomainAssociation2(request: Domains.CreateDomainAssociation2Request, options?: RequestOptions): ApiPromise&lt;CreateDomainAssociationResult, Domains.CreateDomainAssociation2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new domain association for an Amplify app. This action associates a custom domain with the Amplify app

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.createDomainAssociation2({ appId: "some example string" });
  // TODO: Handle 'response' of type CreateDomainAssociationResult
} catch (err) {
  // TODO: Handle 'err' of type Domains.CreateDomainAssociation2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.createDomainAssociation2({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDomainAssociationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsDomainsRequest](src/models/apps-domains-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.createDomainAssociation2(request)`

- **OnSuccess**: <code>[CreateDomainAssociationResult](src/models/create-domain-association-result.ts)</code>
- **OnError**: throws <code>[Domains.CreateDomainAssociation2Error](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.createDomainAssociation2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDomainAssociationResult, Domains.CreateDomainAssociation2Error&gt;</code>, with `result.value` of type <code>[CreateDomainAssociationResult](src/models/create-domain-association-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDomainAssociation(request: Domains.DeleteDomainAssociationRequest, options?: RequestOptions): ApiPromise&lt;DeleteDomainAssociationResult, Domains.DeleteDomainAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a domain association for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.deleteDomainAssociation({
    appId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDomainAssociationResult
} catch (err) {
  // TODO: Handle 'err' of type Domains.DeleteDomainAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .deleteDomainAssociation({ appId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDomainAssociationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique id for an Amplify app. |
| <code>domainName</code> | <code>string</code> | The name of the domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.deleteDomainAssociation(request)`

- **OnSuccess**: <code>[DeleteDomainAssociationResult](src/models/delete-domain-association-result.ts)</code>
- **OnError**: throws <code>[Domains.DeleteDomainAssociationError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.deleteDomainAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDomainAssociationResult, Domains.DeleteDomainAssociationError&gt;</code>, with `result.value` of type <code>[DeleteDomainAssociationResult](src/models/delete-domain-association-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDomainAssociation(request: Domains.GetDomainAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetDomainAssociationResult, Domains.GetDomainAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the domain information for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.getDomainAssociation({
    appId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type GetDomainAssociationResult
} catch (err) {
  // TODO: Handle 'err' of type Domains.GetDomainAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .getDomainAssociation({ appId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDomainAssociationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique id for an Amplify app. |
| <code>domainName</code> | <code>string</code> | The name of the domain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.getDomainAssociation(request)`

- **OnSuccess**: <code>[GetDomainAssociationResult](src/models/get-domain-association-result.ts)</code>
- **OnError**: throws <code>[Domains.GetDomainAssociationError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.getDomainAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDomainAssociationResult, Domains.GetDomainAssociationError&gt;</code>, with `result.value` of type <code>[GetDomainAssociationResult](src/models/get-domain-association-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDomainAssociations2(request: Domains.ListDomainAssociations2Request, options?: RequestOptions): ApiPromise&lt;ListDomainAssociationsResult, Domains.ListDomainAssociations2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the domain associations for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.listDomainAssociations2({ appId: "some example string" });
  // TODO: Handle 'response' of type ListDomainAssociationsResult
} catch (err) {
  // TODO: Handle 'err' of type Domains.ListDomainAssociations2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains.listDomainAssociations2({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDomainAssociationsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing apps from the start. If non-null, a pagination token is returned in a result. Pass its value in here to list more projects. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.listDomainAssociations2(request)`

- **OnSuccess**: <code>[ListDomainAssociationsResult](src/models/list-domain-associations-result.ts)</code>
- **OnError**: throws <code>[Domains.ListDomainAssociations2Error](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.listDomainAssociations2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDomainAssociationsResult, Domains.ListDomainAssociations2Error&gt;</code>, with `result.value` of type <code>[ListDomainAssociationsResult](src/models/list-domain-associations-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDomainAssociation(request: Domains.UpdateDomainAssociationRequest, options?: RequestOptions): ApiPromise&lt;UpdateDomainAssociationResult, Domains.UpdateDomainAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new domain association for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.domains.updateDomainAssociation({
    appId: "some example string",
    domainName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDomainAssociationResult
} catch (err) {
  // TODO: Handle 'err' of type Domains.UpdateDomainAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.domains
  .updateDomainAssociation({ appId: "some example string", domainName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDomainAssociationResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>domainName</code> | <code>string</code> | The name of the domain. |
| <code>body?</code> | <code>[AppsDomainsRequestUpdateDomainAssociation](src/models/apps-domains-request-update-domain-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.domains.updateDomainAssociation(request)`

- **OnSuccess**: <code>[UpdateDomainAssociationResult](src/models/update-domain-association-result.ts)</code>
- **OnError**: throws <code>[Domains.UpdateDomainAssociationError](src/resources/domains.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.domains.updateDomainAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDomainAssociationResult, Domains.UpdateDomainAssociationError&gt;</code>, with `result.value` of type <code>[UpdateDomainAssociationResult](src/models/update-domain-association-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise&lt;DeleteJobResult, Jobs.DeleteJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a job for a branch of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.deleteJob({
    appId: "some example string",
    branchName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteJobResult
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DeleteJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .deleteJob({
    appId: "some example string",
    branchName: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteJobResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the job. |
| <code>jobId</code> | <code>string</code> | The unique ID for the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.deleteJob(request)`

- **OnSuccess**: <code>[DeleteJobResult](src/models/delete-job-result.ts)</code>
- **OnError**: throws <code>[Jobs.DeleteJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.deleteJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteJobResult, Jobs.DeleteJobError&gt;</code>, with `result.value` of type <code>[DeleteJobResult](src/models/delete-job-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise&lt;GetJobResult, Jobs.GetJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a job for a branch of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getJob({
    appId: "some example string",
    branchName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type GetJobResult
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .getJob({ appId: "some example string", branchName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the job. |
| <code>jobId</code> | <code>string</code> | The unique ID for the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getJob(request)`

- **OnSuccess**: <code>[GetJobResult](src/models/get-job-result.ts)</code>
- **OnError**: throws <code>[Jobs.GetJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobResult, Jobs.GetJobError&gt;</code>, with `result.value` of type <code>[GetJobResult](src/models/get-job-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise&lt;ListJobsResult, Jobs.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the jobs for a branch of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobs({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type ListJobsResult
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .listJobs({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the request. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing steps from the start. If a non-null pagination token is returned in a result, pass its value in here to list more steps. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobs(request)`

- **OnSuccess**: <code>[ListJobsResult](src/models/list-jobs-result.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobsResult, Jobs.ListJobsError&gt;</code>, with `result.value` of type <code>[ListJobsResult](src/models/list-jobs-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startJob(request: Jobs.StartJobRequest, options?: RequestOptions): ApiPromise&lt;StartJobResult, Jobs.StartJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a new job for a branch of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.startJob({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type StartJobResult
} catch (err) {
  // TODO: Handle 'err' of type Jobs.StartJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .startJob({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartJobResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the job. |
| <code>body?</code> | <code>[AppsBranchesJobsRequest](src/models/apps-branches-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.startJob(request)`

- **OnSuccess**: <code>[StartJobResult](src/models/start-job-result.ts)</code>
- **OnError**: throws <code>[Jobs.StartJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.startJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartJobResult, Jobs.StartJobError&gt;</code>, with `result.value` of type <code>[StartJobResult](src/models/start-job-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createDeployment(request: Operations.CreateDeploymentRequest, options?: RequestOptions): ApiPromise&lt;CreateDeploymentResult, Operations.CreateDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a deployment for a manually deployed Amplify app. Manually deployed apps are not connected to a Git repository. The maximum duration between the CreateDeployment call and the StartDeployment call cannot exceed 8 hours. If the duration exceeds 8 hours, the StartDeployment call and the associated Job will fail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createDeployment({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type CreateDeploymentResult
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createDeployment({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeploymentResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the job. |
| <code>body?</code> | <code>[AppsBranchesDeploymentsRequest](src/models/apps-branches-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createDeployment(request)`

- **OnSuccess**: <code>[CreateDeploymentResult](src/models/create-deployment-result.ts)</code>
- **OnError**: throws <code>[Operations.CreateDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeploymentResult, Operations.CreateDeploymentError&gt;</code>, with `result.value` of type <code>[CreateDeploymentResult](src/models/create-deployment-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateAccessLogs(request: Operations.GenerateAccessLogsRequest, options?: RequestOptions): ApiPromise&lt;GenerateAccessLogsResult, Operations.GenerateAccessLogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the website access logs for a specific time range using a presigned URL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.generateAccessLogs({ appId: "some example string" });
  // TODO: Handle 'response' of type GenerateAccessLogsResult
} catch (err) {
  // TODO: Handle 'err' of type Operations.GenerateAccessLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.generateAccessLogs({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerateAccessLogsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsAccesslogsRequest](src/models/apps-accesslogs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.generateAccessLogs(request)`

- **OnSuccess**: <code>[GenerateAccessLogsResult](src/models/generate-access-logs-result.ts)</code>
- **OnError**: throws <code>[Operations.GenerateAccessLogsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.generateAccessLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerateAccessLogsResult, Operations.GenerateAccessLogsError&gt;</code>, with `result.value` of type <code>[GenerateAccessLogsResult](src/models/generate-access-logs-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getArtifactUrl(request: Operations.GetArtifactUrlRequest, options?: RequestOptions): ApiPromise&lt;GetArtifactUrlResult, Operations.GetArtifactUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the artifact info that corresponds to an artifact id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getArtifactUrl({ artifactId: "some example string" });
  // TODO: Handle 'response' of type GetArtifactUrlResult
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetArtifactUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getArtifactUrl({ artifactId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetArtifactUrlResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>artifactId</code> | <code>string</code> | The unique ID for an artifact. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getArtifactUrl(request)`

- **OnSuccess**: <code>[GetArtifactUrlResult](src/models/get-artifact-url-result.ts)</code>
- **OnError**: throws <code>[Operations.GetArtifactUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getArtifactUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetArtifactUrlResult, Operations.GetArtifactUrlError&gt;</code>, with `result.value` of type <code>[GetArtifactUrlResult](src/models/get-artifact-url-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listArtifacts(request: Operations.ListArtifactsRequest, options?: RequestOptions): ApiPromise&lt;ListArtifactsResult, Operations.ListArtifactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of end-to-end testing artifacts for a specified app, branch, and job. To return the build artifacts, use the GetJob API. For more information about Amplify testing support, see Setting up end-to-end Cypress tests for your Amplify application in the Amplify Hosting User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listArtifacts({
    appId: "some example string",
    branchName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type ListArtifactsResult
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListArtifactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listArtifacts({
    appId: "some example string",
    branchName: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListArtifactsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of a branch that is part of an Amplify app. |
| <code>jobId</code> | <code>string</code> | The unique ID for a job. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing artifacts from start. If a non-null pagination token is returned in a result, pass its value in here to list more artifacts. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listArtifacts(request)`

- **OnSuccess**: <code>[ListArtifactsResult](src/models/list-artifacts-result.ts)</code>
- **OnError**: throws <code>[Operations.ListArtifactsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listArtifacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListArtifactsResult, Operations.ListArtifactsError&gt;</code>, with `result.value` of type <code>[ListArtifactsResult](src/models/list-artifacts-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDeployment(request: Operations.StartDeploymentRequest, options?: RequestOptions): ApiPromise&lt;StartDeploymentResult, Operations.StartDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a deployment for a manually deployed app. Manually deployed apps are not connected to a Git repository. The maximum duration between the CreateDeployment call and the StartDeployment call cannot exceed 8 hours. If the duration exceeds 8 hours, the StartDeployment call and the associated Job will fail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startDeployment({
    appId: "some example string",
    branchName: "some example string",
  });
  // TODO: Handle 'response' of type StartDeploymentResult
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startDeployment({ appId: "some example string", branchName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDeploymentResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the deployment job. |
| <code>body?</code> | <code>[AppsBranchesDeploymentsStartRequest](src/models/apps-branches-deployments-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDeployment(request)`

- **OnSuccess**: <code>[StartDeploymentResult](src/models/start-deployment-result.ts)</code>
- **OnError**: throws <code>[Operations.StartDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDeploymentResult, Operations.StartDeploymentError&gt;</code>, with `result.value` of type <code>[StartDeploymentResult](src/models/start-deployment-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopJob(request: Operations.StopJobRequest, options?: RequestOptions): ApiPromise&lt;StopJobResult, Operations.StopJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a job that is in progress for a branch of an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopJob({
    appId: "some example string",
    branchName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type StopJobResult
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopJob({ appId: "some example string", branchName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopJobResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>branchName</code> | <code>string</code> | The name of the branch to use for the stop job request. |
| <code>jobId</code> | <code>string</code> | The unique id for the job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopJob(request)`

- **OnSuccess**: <code>[StopJobResult](src/models/stop-job-result.ts)</code>
- **OnError**: throws <code>[Operations.StopJobError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopJobResult, Operations.StopJobError&gt;</code>, with `result.value` of type <code>[StopJobResult](src/models/stop-job-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tags for a specified Amazon Resource Name (ARN).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) to use to list tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags the resource with a tag key and value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) to use to tag a resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Untags a resource with a specified Amazon Resource Name (ARN).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) to use to untag a resource. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to use to untag a resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Webhooks

> Source: [Webhooks](src/resources/webhooks.ts)

<details>
<summary><code>createWebhook(request: Webhooks.CreateWebhookRequest, options?: RequestOptions): ApiPromise&lt;CreateWebhookResult, Webhooks.CreateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new webhook on an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.createWebhook({ appId: "some example string" });
  // TODO: Handle 'response' of type CreateWebhookResult
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.CreateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.createWebhook({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWebhookResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>body?</code> | <code>[AppsWebhooksRequest](src/models/apps-webhooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.createWebhook(request)`

- **OnSuccess**: <code>[CreateWebhookResult](src/models/create-webhook-result.ts)</code>
- **OnError**: throws <code>[Webhooks.CreateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.createWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWebhookResult, Webhooks.CreateWebhookError&gt;</code>, with `result.value` of type <code>[CreateWebhookResult](src/models/create-webhook-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise&lt;DeleteWebhookResult, Webhooks.DeleteWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a webhook.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.deleteWebhook({ webhookId: "some example string" });
  // TODO: Handle 'response' of type DeleteWebhookResult
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.DeleteWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.deleteWebhook({ webhookId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWebhookResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>webhookId</code> | <code>string</code> | The unique ID for a webhook. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.deleteWebhook(request)`

- **OnSuccess**: <code>[DeleteWebhookResult](src/models/delete-webhook-result.ts)</code>
- **OnError**: throws <code>[Webhooks.DeleteWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.deleteWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWebhookResult, Webhooks.DeleteWebhookError&gt;</code>, with `result.value` of type <code>[DeleteWebhookResult](src/models/delete-webhook-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise&lt;GetWebhookResult, Webhooks.GetWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the webhook information that corresponds to a specified webhook ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhook({ webhookId: "some example string" });
  // TODO: Handle 'response' of type GetWebhookResult
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getWebhook({ webhookId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWebhookResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>webhookId</code> | <code>string</code> | The unique ID for a webhook. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhook(request)`

- **OnSuccess**: <code>[GetWebhookResult](src/models/get-webhook-result.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWebhookResult, Webhooks.GetWebhookError&gt;</code>, with `result.value` of type <code>[GetWebhookResult](src/models/get-webhook-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhooks(request: Webhooks.ListWebhooksRequest, options?: RequestOptions): ApiPromise&lt;ListWebhooksResult, Webhooks.ListWebhooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of webhooks for an Amplify app.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.listWebhooks({ appId: "some example string" });
  // TODO: Handle 'response' of type ListWebhooksResult
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ListWebhooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.listWebhooks({ appId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWebhooksResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>appId</code> | <code>string</code> | The unique ID for an Amplify app. |
| <code>nextToken?</code> | <code>string</code> | A pagination token. Set to null to start listing webhooks from the start. If non-null,the pagination token is returned in a result. Pass its value in here to list more webhooks. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of records to list in a single response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.listWebhooks(request)`

- **OnSuccess**: <code>[ListWebhooksResult](src/models/list-webhooks-result.ts)</code>
- **OnError**: throws <code>[Webhooks.ListWebhooksError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.listWebhooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWebhooksResult, Webhooks.ListWebhooksError&gt;</code>, with `result.value` of type <code>[ListWebhooksResult](src/models/list-webhooks-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWebhook(request: Webhooks.UpdateWebhookRequest, options?: RequestOptions): ApiPromise&lt;UpdateWebhookResult, Webhooks.UpdateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a webhook.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.updateWebhook({ webhookId: "some example string" });
  // TODO: Handle 'response' of type UpdateWebhookResult
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.UpdateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.updateWebhook({ webhookId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWebhookResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>webhookId</code> | <code>string</code> | The unique ID for a webhook. |
| <code>body?</code> | <code>[WebhooksRequest](src/models/webhooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.updateWebhook(request)`

- **OnSuccess**: <code>[UpdateWebhookResult](src/models/update-webhook-result.ts)</code>
- **OnError**: throws <code>[Webhooks.UpdateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.updateWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWebhookResult, Webhooks.UpdateWebhookError&gt;</code>, with `result.value` of type <code>[UpdateWebhookResult](src/models/update-webhook-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonAmplifyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

