import express from "express";
import { getHealth } from "./controllers/health.controller.ts";
import { handleRequestError } from "./middleware/error-handler.ts";
import { createAuthRouter } from "./routes/auth.routes.ts";
import { createAuthService } from "./services/auth.service.ts";

export function createApp(signingKey: Uint8Array) {
  const app = express();

  app.get("/health", getHealth);
  app.use("/api/v1", createAuthRouter(createAuthService(signingKey)));
  app.use(handleRequestError);

  return app;
}
