import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    env: {
      APP_SECRET: "test-secret-dusis-32-characters-minimum",
      NODE_ENV: "test",
    },
  },
});
