import path from "path";
import rtlcss from "rtlcss";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import react from "@vitejs/plugin-react";
import gtmPlugin from "./plugins/vite-plugin-gtm";
import wpPlugin from "./plugins/vite-plugin-wp";

const isProd = process.env.NODE_ENV === "production";
const isWordpress = process.argv.includes("--wp");

// https://vite.dev/config/
export default defineConfig({
  base: "",
  publicDir: path.resolve(__dirname, "public"),
  plugins: [react(), svgr(), gtmPlugin("GTM-WZ7LJ3"), isWordpress && wpPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  css: {
    modules: {
      generateScopedName: "[name]_[local]__[hash:base64:5]",
    },
    postcss: {
      plugins: [rtlcss()],
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    modulePreload: false,
    outDir: path.resolve(__dirname, isWordpress ? "_wp" : "build"),
    sourcemap: !isProd,
    emptyOutDir: true,
  },
});
