import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 3100);
const baseURL = process.env.BASE_URL ?? `http://localhost:${port}`;
const useLocalServer = !process.env.BASE_URL;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    locale: "pt-BR",
    trace: "on-first-retry",
  },
  projects: [
    { name: "api", testMatch: /api\/.*\.spec\.ts/, testIgnore: /admin\.spec\.ts/ },
    { name: "desktop", testMatch: /e2e\/.*\.spec\.ts/, use: { ...devices["Desktop Chrome"] } },
    { name: "celular", testMatch: /e2e\/.*\.spec\.ts/, use: { ...devices["Pixel 7"] } },
    // Apaga os dados da loja; por isso roda depois de todos os outros.
    { name: "limpeza", testMatch: /admin\.spec\.ts/, dependencies: ["api", "desktop", "celular"] },
  ],
  webServer: useLocalServer
    ? {
        command: `npm run build && npm run start -- -p ${port}`,
        env: {
          LIMITE_FRETE_POR_MINUTO: "100000",
          LIMITE_CONTA_POR_MINUTO: "100000",
          CRON_SECRET: "segredo-de-teste-com-mais-de-16",
        },
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 240_000,
      }
    : undefined,
});
