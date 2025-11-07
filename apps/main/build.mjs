import esbuild from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const isWatch = process.argv.includes("--watch");

// Shared build options
const baseConfig = {
  bundle: true,
  platform: "node",
  target: "node20",
  external: ["electron"],
  sourcemap: true,
  minify: false,
  format: "cjs", // CommonJS for preload compatibility
};

// Build preload script
const buildPreload = async () => {
  const ctx = await esbuild.context({
    ...baseConfig,
    entryPoints: [path.join(__dirname, "src/preload.ts")],
    outfile: path.join(__dirname, "dist/preload.js"),
  });

  if (isWatch) {
    await ctx.watch();
    console.log("👀 Watching preload...");
  } else {
    await ctx.rebuild();
    await ctx.dispose();
    console.log("✅ Preload built");
  }
};

// Build main process
const buildMain = async () => {
  const ctx = await esbuild.context({
    ...baseConfig,
    entryPoints: [path.join(__dirname, "src/main.ts")],
    outfile: path.join(__dirname, "dist/main.js"),
  });

  if (isWatch) {
    await ctx.watch();
    console.log("👀 Watching main...");
  } else {
    await ctx.rebuild();
    await ctx.dispose();
    console.log("✅ Main built");
  }
};

// Build all
Promise.all([buildPreload(), buildMain()]).catch(() => process.exit(1));
