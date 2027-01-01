import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import type { DatabaseSync } from "node:sqlite";
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const cache = globalThis as typeof globalThis & {
  thDB?: PrismaClient;
  demoDB?: DatabaseSync;
};
const db = url
  ? (cache.thDB ??= new PrismaClient({
      adapter: new PrismaPg({
        connectionString: url,
        max: 3,
        connectionTimeoutMillis: 6000,
      }),
    }))
  : null;
export async function record(
  email: string,
  enquiry?: { name: string; message: string },
) {
  const id = crypto.randomUUID();
  if (db) {
    if (enquiry)
      await db.$executeRaw`INSERT INTO enquiries(id,name,email,message) VALUES(${id},${enquiry.name},${email},${enquiry.message})`;
    else
      await db.subscribers.upsert({
        where: { email },
        update: {},
        create: { email },
      });
    return { local: false };
  }
  if (process.env.VERCEL || process.env.NODE_ENV !== "development") return null;
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite")!;
  const local = (cache.demoDB ??= new DatabaseSync(":memory:"));
  local.exec(
    "CREATE TABLE IF NOT EXISTS enquiries(id TEXT PRIMARY KEY,name TEXT,email TEXT,message TEXT);CREATE TABLE IF NOT EXISTS subscribers(email TEXT PRIMARY KEY)",
  );
  if (enquiry)
    local
      .prepare("INSERT INTO enquiries VALUES (?,?,?,?)")
      .run(id, enquiry.name, email, enquiry.message);
  else local.prepare("INSERT OR IGNORE INTO subscribers VALUES (?)").run(email);
  return { local: true };
}
