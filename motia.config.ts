// @ts-nocheck
import "dotenv/config";
import { defineConfig } from "motia";

// NOTE:
// The current Motia type definitions don't yet expose the `services`
// config property, but the CLI/runtime supports it. We disable TS
// checking in this file to avoid false-positive type errors.
export default defineConfig({
  services: {
    paths: ["src/services"],
  },
});
