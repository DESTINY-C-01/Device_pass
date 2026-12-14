import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  mongoUri: process.env.MONGODB_URI ?? "",
  mongoDb: process.env.MONGODB_DB,
  jwtSecret: process.env.JWT_SECRET ?? "",
  clientOrigins: (process.env.CLIENT_ORIGIN ?? "http://localhost:3000").split(",").map((s) => s.trim()),
  seedDemo: process.env.SEED_DEMO !== "false",
};

/** Fail fast at boot with a readable message instead of erroring on the first request. */
export function assertConfig() {
  if (!config.mongoUri) throw new Error("MONGODB_URI is not set. Copy .env.example to .env and fill it in.");
  if (config.jwtSecret.length < 16) throw new Error("JWT_SECRET must be a random string of 16+ characters.");
}
