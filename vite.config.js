import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const authApiModuleUrl = pathToFileURL(resolve("server", "auth.js")).href;

export default defineConfig({
  plugins: [
    react(),
    {
      name: "ridebd-auth-api",
      async configureServer(server) {
        const { handleAuthRequest } = await import(authApiModuleUrl);
        server.middlewares.use((request, response, next) => {
          handleAuthRequest(request, response)
            .then((handled) => {
              if (!handled) next();
            })
            .catch((error) => {
              console.error("RideBD API middleware failed:", error);
              if (!response.headersSent) {
                response.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
                response.end(JSON.stringify({ error: "Authentication is temporarily unavailable." }));
              }
            });
        });
      },
    },
  ],
});
