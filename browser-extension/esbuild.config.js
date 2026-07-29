const esbuild = require("esbuild");
const path = require("path");
const fs = require("fs");

const isWatch = process.argv.includes("--watch");

// Simple copy function to replace the copy plugin
function copyFiles() {
  // Create build directory if it doesn't exist
  if (!fs.existsSync("build")) {
    fs.mkdirSync("build", { recursive: true });
  }

  // Generate a build-specific manifest with paths relative to the build directory
  const sourceManifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
  const buildManifest = {
    ...sourceManifest,
    background: {
      ...sourceManifest.background,
      service_worker: "service-worker.js",
    },
    content_scripts: (sourceManifest.content_scripts || []).map((entry) => ({
      ...entry,
      js: ["content-script.js"],
    })),
    action: {
      ...sourceManifest.action,
      default_popup: "popup.html",
      default_icon: {
        16: "icon-16.svg",
        48: "icon-48.svg",
        128: "icon-128.svg",
      },
    },
    icons: {
      16: "icon-16.svg",
      48: "icon-48.svg",
      128: "icon-128.svg",
      512: "icon-512.svg",
    },
  };

  fs.writeFileSync(
    path.join("build", "manifest.json"),
    JSON.stringify(buildManifest, null, 2),
  );
  console.log("Wrote build/manifest.json with build-relative paths");

  // Copy popup.html
  fs.copyFileSync("public/popup.html", "build/popup.html");
  console.log("Copied public/popup.html to build/popup.html");

  // Copy icons
  const iconsDir = "public/icons";
  const buildIconsDir = "build";

  if (fs.existsSync(iconsDir)) {
    fs.readdirSync(iconsDir).forEach((file) => {
      fs.copyFileSync(
        path.join(iconsDir, file),
        path.join(buildIconsDir, file),
      );
      console.log(`Copied public/icons/${file} to build/${file}`);
    });
  }
}

const commonConfig = {
  logLevel: "info",
  sourcemap: true,
  target: "ES2020",
  jsx: "automatic",
  jsxImportSource: "react",
};

const configs = [
  // Service Worker
  {
    entryPoints: ["src/background/service-worker.ts"],
    outfile: "build/service-worker.js",
    bundle: true,
    format: "iife",
    ...commonConfig,
  },
  // Content Script
  {
    entryPoints: ["src/content/content-script.ts"],
    outfile: "build/content-script.js",
    bundle: true,
    format: "iife",
    ...commonConfig,
  },
  // Popup
  {
    entryPoints: ["src/popup/popup-entry.tsx"],
    outfile: "build/popup.js",
    bundle: true,
    format: "iife",
    ...commonConfig,
  },
];

async function build() {
  try {
    if (isWatch) {
      // Watch mode
      console.log("Starting watch mode...");

      for (const config of configs) {
        const context = await esbuild.context(config);
        await context.watch();
      }

      copyFiles();
      console.log("Watching for changes...");
    } else {
      // Build mode
      await Promise.all(configs.map((config) => esbuild.build(config)));
      copyFiles();
      console.log("Build complete!");
    }
  } catch (error) {
    console.error("Build failed:", error);
    process.exit(1);
  }
}

build();
