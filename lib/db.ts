import { PrismaClient, Prisma } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { readFileSync } from "node:fs";
import type { DatabaseSync } from "node:sqlite";
import { catalog, type Product } from "./catalog";
const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
export const demo = !url;
const g = globalThis as typeof globalThis & {
  thPrisma?: PrismaClient;
  thLite?: DatabaseSync;
};
export const prisma = url
  ? (g.thPrisma ??= new PrismaClient({
      adapter: new PrismaPg({ connectionString: url, max: 3 }),
    }))
  : undefined;
function local() {
  if (process.env.VERCEL) throw Error("Configure PostgreSQL");
  if (!g.thLite) {
    const { DatabaseSync } = process.getBuiltinModule("node:sqlite")!;
    const db = new DatabaseSync(":memory:");
    db.exec(
      readFileSync(process.cwd() + "/001.sql", "utf8") +
        readFileSync(process.cwd() + "/002.sql", "utf8"),
    );
    g.thLite = db;
  }
  return g.thLite;
}
type Value = string | number;
export async function query<T = Record<string, string>>(
  sql: string,
  args: Value[] = [],
  client: Prisma.TransactionClient | undefined = prisma,
): Promise<T[]> {
  if (client) {
    let i = 0;
    return client.$queryRawUnsafe<T[]>(
      sql.replaceAll("?", () => "$" + ++i),
      ...args,
    );
  }
  return local()
    .prepare(sql)
    .all(...args) as T[];
}
export async function products(): Promise<Product[]> {
  if (prisma) return prisma.products.findMany({ orderBy: { sku: "asc" } });
  return process.env.VERCEL
    ? catalog
    : query<Product>("SELECT * FROM products ORDER BY sku");
}
export async function save(name: string, email: string, message: string) {
  const id = crypto.randomUUID();
  await query(
    "INSERT INTO enquiries(id,name,email,message) VALUES(?,?,?,?) RETURNING id",
    [id, name, email, message],
  );
  return { id, local: demo };
}
export function failure() {
  return Response.json(
    { error: "Service unavailable. Check database settings and migrations." },
    { status: 503 },
  );
}
