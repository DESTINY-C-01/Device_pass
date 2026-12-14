import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { assertConfig, config } from "./config";
import { connectDb } from "./db";
import { errorHandler } from "./http";
import admin from "./routes/admin";
import auth from "./routes/auth";
import bootstrap from "./routes/bootstrap";
import devices from "./routes/devices";
import maintenance from "./routes/maintenance";
import reminders from "./routes/reminders";
import repairs from "./routes/repairs";

async function main() {
  assertConfig();
  await connectDb();

  const app = express();
  app.use(helmet());
  app.use(cors({ origin: config.clientOrigins }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => { res.json({ ok: true }); });
  app.use(["/api/auth/login", "/api/auth/signup", "/api/auth/admin/login"], rateLimit({ windowMs: 15 * 60 * 1000, limit: 50, standardHeaders: true, legacyHeaders: false, message: { error: "Too many attempts. Try again in a few minutes." } }));
  app.use("/api/auth", auth);
  app.use("/api/bootstrap", bootstrap);
  app.use("/api/devices", devices);
  app.use("/api/repairs", repairs);
  app.use("/api/maintenance", maintenance);
  app.use("/api/reminders", reminders);
  app.use("/api/admin", admin);
  app.use((_req, res) => { res.status(404).json({ error: "Not found" }); });
  app.use(errorHandler);

  app.listen(config.port, () => console.log(`DevicePass API listening on http://localhost:${config.port}`));
}

main().catch((e: Error) => { console.error(`Startup failed: ${e.message}`); process.exit(1); });
