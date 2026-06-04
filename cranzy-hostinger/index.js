// Cranzy SaaS Hub — Hostinger Node.js entrypoint
// This file bootstraps the production server.
// The server serves the React app (public/) AND all /api/* routes.
import("./index.mjs").catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
