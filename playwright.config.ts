import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

const preinstalledShell = "/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell";

export default defineConfig({
  testDir: "./e2e",
  timeout: 45000,
  use: {
    baseURL: "http://localhost:3000",
    launchOptions: {
      ...(existsSync(preinstalledShell) ? { executablePath: preinstalledShell } : {}),
      args: [
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-webgl",
        "--ignore-gpu-blocklist",
      ],
    },
  },
});
