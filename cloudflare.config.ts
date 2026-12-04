import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "81ec771b6c6c60cebed65006deea0d79",
  worker: defineWorker({
    name: "gymfresh-lite",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-04",
    domains: ["gymfresh-lite.cardecal.eu"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
