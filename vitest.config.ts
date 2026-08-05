import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@egeuysall/kern-cache": new URL("./packages/cache/dist/index.js", import.meta.url).pathname,
      "@egeuysall/kern-context": new URL("./packages/context/dist/index.js", import.meta.url)
        .pathname,
      "@egeuysall/kern-protocol": new URL("./packages/protocol/dist/index.js", import.meta.url)
        .pathname,
      "@egeuysall/kern-scheduler": new URL("./packages/scheduler/dist/index.js", import.meta.url)
        .pathname,
      "@egeuysall/kern-telemetry": new URL("./packages/telemetry/dist/index.js", import.meta.url)
        .pathname,
      "@egeuysall/kern": new URL("./packages/core/dist/index.js", import.meta.url).pathname,
      "@egeuysall/kern-benchmark": new URL("./packages/benchmark/dist/index.js", import.meta.url)
        .pathname,
      "@egeuysall/kern-mcp": new URL("./packages/mcp/dist/index.js", import.meta.url).pathname,
      "@egeuysall/kern-adapter-vercel-ai": new URL(
        "./packages/adapter-vercel-ai/dist/index.js",
        import.meta.url,
      ).pathname,
      "@egeuysall/kern-provider-vercel": new URL(
        "./packages/provider-vercel/dist/index.js",
        import.meta.url,
      ).pathname,
      "@egeuysall/kern-provider-openai": new URL(
        "./packages/provider-openai/dist/index.js",
        import.meta.url,
      ).pathname,
      "@egeuysall/kern-provider-anthropic": new URL(
        "./packages/provider-anthropic/dist/index.js",
        import.meta.url,
      ).pathname,
    },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
