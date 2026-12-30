import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:8787";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    browserName: "chromium",
  },
  webServer: {
    command: "npm run dev -- --ip 127.0.0.1",
    url: baseURL,
    env: { WRANGLER_SEND_METRICS: "false", WRANGLER_HIDE_BANNER: "true" },
  },
});
