import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Base path for Electron
  base: "./",

  // Build configuration
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // Generate sourcemaps for debugging
    sourcemap: true,
    // Rollup options
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
        },
      },
    },
  },

  // Dev server configuration
  server: {
    port: 5173,
    strictPort: true,
    // Allow Electron to access the dev server
    cors: true,
  },

  // Path aliases to match TypeScript paths
  resolve: {
    alias: {
      "@workspace/shared": path.resolve(__dirname, "../../shared/types/src"),
    },
  },
});
