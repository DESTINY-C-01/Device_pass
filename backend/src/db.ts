import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { MongoClient, type Db } from "mongodb";
import { config } from "./config";
import type { DeviceDoc, ReminderDoc, RepairDoc, UserDoc } from "./models";
import { seedDevices, seedReminders, seedRepairs } from "./seedData";

let database: Db | null = null;

export const newDeviceId = () => `DP-${randomBytes(2).toString("hex").toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
export const newRepairId = () => `R-${randomBytes(3).toString("hex").toUpperCase()}`;
export const newReminderId = () => `M-${randomBytes(3).toString("hex").toUpperCase()}`;

export function db(): Db {
  if (!database) throw new Error("Database not connected");
  return database;
}

export async function connectDb() {
  const client = new MongoClient(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
  try {
    await client.connect();
  } catch {
    throw new Error("Cannot reach MongoDB. Check MONGODB_URI and that MongoDB is running.");
  }
  database = client.db(config.mongoDb);
  await Promise.all([
    database.collection("users").createIndex({ email: 1 }, { unique: true }),
    database.collection("devices").createIndex({ id: 1 }, { unique: true }),
    database.collection("devices").createIndex({ ownerId: 1 }),
    database.collection("repairs").createIndex({ id: 1 }, { unique: true }),
    database.collection("repairs").createIndex({ customerId: 1 }),
    database.collection("reminders").createIndex({ ownerId: 1 }),
  ]);
  if (config.seedDemo) await seed(database);
}

async function seed(d: Db) {
  const users = d.collection<UserDoc>("users");
  if ((await users.estimatedDocumentCount()) > 0) return;
  const passwordHash = await bcrypt.hash("demo1234", 10);
  const base = { passwordHash, active: true, createdAt: new Date() };
  const docs: UserDoc[] = [
    { ...base, name: "Ada Obi", email: "ada@example.com", role: "customer" },
    { ...base, name: "Tunde Adeyemi", email: "tunde@example.com", role: "customer" },
    { ...base, name: "Ngozi Eze", email: "ngozi@example.com", role: "customer" },
    { ...base, name: "Emeka Obi", email: "emeka@example.com", role: "customer" },
    { ...base, name: "Chidi Mba", email: "chidi@example.com", role: "technician", verified: true, speciality: "Laptops & phones" },
    { ...base, name: "Fatima Bello", email: "fatima@example.com", role: "technician", verified: false, speciality: "Cameras & audio" },
    { ...base, name: "Admin", email: "admin@devicepass.app", role: "admin" },
  ];
  const res = await users.insertMany(docs);
  const idByName = Object.fromEntries(docs.map((u, i) => [u.name, res.insertedIds[i].toHexString()]));
  const ada = idByName["Ada Obi"];
  await d.collection<DeviceDoc>("devices").insertMany(seedDevices.map((x) => ({ ...x, ownerId: ada, createdAt: new Date() })));
  await d.collection<RepairDoc>("repairs").insertMany(seedRepairs.map((r) => ({ ...r, customerId: idByName[r.customer] ?? ada })));
  await d.collection<ReminderDoc>("reminders").insertMany(seedReminders.map((r) => ({ ...r, ownerId: ada })));
  console.log("Seeded demo data (password: demo1234)");
}
