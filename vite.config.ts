// 1. Change the import source to "vitest/config"
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    // Adding this ensures your @ alias works inside tests too
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    coverage: {
      provider: "v8", // or 'istanbul'
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/**",
        "src/main.tsx",
        "src/vite-env.d.ts",
        "**/index.ts", // 👈 This excludes all index.ts files
      ],
      thresholds: {
        lines: 95,
        functions: 95,
        branches: 90,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
