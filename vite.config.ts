import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { nodePolyfills } from "vite-plugin-node-polyfills";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Polyfill Node.js globals/builtins for browser (needed by web3 / @web3-onboard / walletconnect)
    nodePolyfills({
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
      protocolImports: true,
    }),
  ],
  server: {
    port: 3000,
    // Bind to IPv4 explicitly: Node 18+ resolves "localhost" to IPv6 (::1) first,
    // which makes the dev server unreachable for IPv4 clients on some Windows setups.
    host: "127.0.0.1",
    strictPort: false,
    open: false,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:4000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    port: 3000,
    host: "127.0.0.1",
  },
  build: {
    outDir: "build",
    sourcemap: false,
    chunkSizeWarningLimit: 2000,
  },
  resolve: {
    // Some web3 deps ship dual CJS/ESM with quirky exports; let Vite optimize them.
    dedupe: ["react", "react-dom"],
  },
  optimizeDeps: {
    esbuildOptions: {
      // Treat top-level `this` as the global object (some legacy CJS deps need this)
      define: {
        global: "globalThis",
      },
    },
  },
});
