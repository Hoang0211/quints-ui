import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  // Marks the bundle as a Client Component module for React Server Components
  // (e.g. Next.js App Router): components use hooks and context, and Popover/Table
  // create context at module load. Other bundlers ignore the directive.
  banner: { js: '"use client";' },
});
