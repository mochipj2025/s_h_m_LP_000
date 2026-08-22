import { sites } from "@openai/sites-vite-plugin";
import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig(async () => {
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";

  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    plugins: [
      vinext(),
      sites(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        config: {
          name: "design-foundry",
          main: "./worker/index.ts",
          compatibility_date: "2026-08-22",
          compatibility_flags: ["nodejs_compat"],
          assets: { binding: "ASSETS" },
          observability: { enabled: true, head_sampling_rate: 1 },
        },
      }),
    ],
  };
});
