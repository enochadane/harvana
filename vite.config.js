import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

// https://vitejs.dev/config/
export default defineConfig({
  // base: "https://d3tcb4ubx62w4o.cloudfront.net/v1/",
  plugins: [react(), cssInjectedByJsPlugin()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `v1/chatbot.js`,
        chunkFileNames: `v1/[name].js`,
        assetFileNames: `v1/[name].[ext]`,
      },
    },
  },
  define: {
    VITE_S3_BUCKET: JSON.stringify(process.env.S3_BUCKET),
    VITE_CLOUDFRONT_DISTRIBUTION_ID: JSON.stringify(
      process.env.CLOUDFRONT_DISTRIBUTION_ID
    ),
    VITE_AWS_ACCESS_KEY_ID: JSON.stringify(process.env.AWS_ACCESS_KEY_ID),
    VITE_AWS_SECRET_ACCESS_KEY: JSON.stringify(
      process.env.AWS_SECRET_ACCESS_KEY
    ),
    VITE_AWS_REGION: JSON.stringify(process.env.AWS_REGION),
  },
  server: {
    cors: true,
  },
});
