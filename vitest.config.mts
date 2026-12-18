import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Vite 8 reads the "@/*" alias from tsconfig itself; no vite-tsconfig-paths plugin needed.
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    // RTL only auto-unmounts between tests when afterEach is a global; without this,
    // renders from earlier tests leak into later queries.
    globals: true,
    // Scoped to src/ so Playwright specs (Phase 4, e2e/) are never picked up by Vitest.
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
