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
export class Invalid extends Error {}
export async function purchase(
  email: string,
  phone: string,
  cart: Record<string, number>,
  code: string,
) {
  const run = async (tx?: Prisma.TransactionClient) => {
    const lines = [];
    let total = 0;
    for (const [sku, n] of Object.entries(cart).sort()) {
      if (!Number.isSafeInteger(n) || n < 1 || n > 99)
        throw new Invalid("Invalid quantity");
      const [p] = await query<Product>(
        "UPDATE products SET stock=stock-? WHERE sku=? AND stock>=? RETURNING *",
        [n, sku, n],
        tx,
      );
      if (!p) throw new Invalid("Stock changed. Check your bag and retry.");
      total += p.price * n;
      lines.push({ sku, name: p.brand + " " + p.model, n, price: p.price });
    }
    if (!lines.length) throw new Invalid("Empty cart");
    if (code) {
      const [coupon] = await query<{ percent: number }>(
        "SELECT percent FROM coupons WHERE code=?",
        [code],
        tx,
      );
      if (!coupon) throw new Invalid("Invalid coupon");
      total = Math.round((total * (100 - coupon.percent)) / 100);
    }
    const id = crypto.randomUUID();
    await query(
      "INSERT INTO purchases(id,email,items,total,status,created,phone) VALUES(?,?,?,?,?,?,?) RETURNING id",
      [
        id,
        email,
        JSON.stringify(lines),
        total,
        "Received",
        new Date().toISOString(),
        phone,
      ],
      tx,
    );
    return id;
  };
  if (prisma) return prisma.$transaction(run);
  const db = local();
  db.exec("BEGIN");
  try {
    const id = await run();
    db.exec("COMMIT");
    return id;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
