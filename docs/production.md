# Production runbook

## Validate before release

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm typecheck
(cd runtime-go && go test -race ./... && go vet ./...)
pnpm benchmark:general
AAR_BENCHMARK_LIVE=1 AAR_BENCHMARK_TASKS=20 pnpm benchmark
```

The general matrix uses the same model-driven runtime for both groups and
checks independent reads, dependency chains, and write barriers. It is a local
I/O fixture, so it validates scheduler behavior rather than provider capacity.
The live benchmark must be run with the actual provider, model, pricing, and a
representative task set before publishing a performance claim.

## Publish the SDK

The workspace product name is `kern`; npm publication uses your available
`@egeuysall` user scope because the unscoped `kern` name and `@kern` scope are
already taken. First verify the package set without publishing:

```bash
pnpm release:check
```

Create or own the `kern` npm scope, configure the trusted publisher for each
public package, then tag a release. The release workflow
uses npm trusted publishing with GitHub Actions OIDC. It requires the npm
trusted publisher to be configured for this repository and workflow, and the
package versions must be advanced before the tag is pushed.

Consumers can then install the SDK with:

```bash
pnpm add @egeuysall/kern @egeuysall/kern-provider-openai
```

## Deploy Convex event storage

Use the existing Convex CLI from the repository root. Configure a production
deployment once, set its environment variables, and deploy the functions:

```bash
pnpm convex:dev
pnpm exec convex env set AAR_CONVEX_INGEST_KEY "use-a-secret-manager-value"
CONVEX_DEPLOYMENT=prod:your-deployment pnpm convex:deploy
```

Set `AAR_CONVEX_URL` to the deployment HTTP-actions URL and configure the same
ingest key in the runtime or trace service. Do not put deployment keys in the
repository or browser bundle.

## Run the gateway

The gateway is safe for loopback by default. For a public deployment, require
all of the following:

```bash
AAR_HOST=0.0.0.0
AAR_API_KEY="secret-from-secret-manager"
AAR_ALLOWED_TOOLS="server/tool-a,server/tool-b"
AAR_RATE_LIMIT_PER_MINUTE=120
pnpm --filter @egeuysall/kern-gateway start
```

Put TLS and request-size limits in the edge proxy. Keep the allowlist narrow;
the gateway will refuse a non-loopback bind without both an API key and a
non-empty exact tool allowlist.

## Graceful MCP ownership

Long-lived SDK users should use `createMCPGateway` so upstream processes close
with the host application:

```ts
import { createMCPGateway } from "@egeuysall/kern-mcp";

const handle = await createMCPGateway({ servers });
const runtime = createRuntime({ provider, tools: handle.tools });
process.once("SIGTERM", () => void handle.close());
```
