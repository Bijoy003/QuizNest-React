import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
    devtools: {
        apply: "serve",
    },
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    server: {
        port: 3200,
        strictPort: true, // fail instead of auto-picking a free port if 3200 is taken
        proxy: {
            "/api": {
                target: "http://localhost:3100",
                changeOrigin: true,
            },
        },
    },
    preview: {
        port: 3200,
    },
});
