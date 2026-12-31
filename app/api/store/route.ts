import { auth, adminEmail } from "../../../lib/auth";
import {
  demo,
  query,
  products,
  purchase,
  failure,
  Invalid,
} from "../../../lib/db";
import { hash } from "bcryptjs";
import { stages } from "../../../lib/shared";
const json = Response.json;
export async function GET() {
  try {
    const user = (await auth())?.user;
    const email = user?.email,
      admin = user?.id === "staff";
    const empty = demo && !!process.env.VERCEL;
    const read = (s: string) => (empty ? [] : query(s));
    return json(
      {
        demo,
        admin,
        user,
        products: await products(),
        orders: !email
          ? []
          : await query(
              "SELECT * FROM purchases " +
                (admin ? "" : "WHERE email=? ") +
                "ORDER BY created DESC",
              admin ? [] : [email],
            ),
        reviews: await read("SELECT sku,rating,comment FROM reviews"),
        settings: Object.fromEntries(
          (await read("SELECT * FROM settings")).map((r) => [r.id, r.value]),
        ),
        customers: admin ? await query("SELECT email,name FROM accounts") : [],
        enquiries: admin
          ? await query(
              "SELECT name,email,message FROM enquiries ORDER BY created_at DESC",
            )
          : [],
        subscribers: admin ? await query("SELECT email FROM subscribers") : [],
        coupons: admin ? await query("SELECT * FROM coupons") : [],
      },
      { headers: { "Cache-Control": "private,no-store" } },
    );
  } catch (e) {
    console.error(e instanceof Error ? e.message : "Store unavailable");
    return failure();
  }
}
export async function POST(req: Request) {
  const bad = (error: string, status = 400) => json({ error }, { status });
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 20000
  )
    return bad("Invalid request");
  if (demo && process.env.VERCEL) return failure();
  const b = await req.json().catch(() => null);
  if (!b) return bad("Invalid JSON");
  const text = (k: string) =>
    typeof b[k] === "string" ? b[k].trim().slice(0, 500) : "";
  const op = text("op"),
    email = text("email").toLowerCase(),
    name = text("name"),
    code = text("code").toUpperCase(),
    sku = text("sku");
  try {
    if (op === "register" || op === "subscribe") {
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254)
        return bad("Invalid email");
      if (op === "subscribe")
        await query(
          "INSERT INTO subscribers VALUES (?) ON CONFLICT DO NOTHING RETURNING email",
          [email],
        );
      else {
        if (
          email === adminEmail ||
          !name ||
          typeof b.password !== "string" ||
          b.password.length < 10 ||
          Buffer.byteLength(b.password) > 72
        )
          return bad("Check name, email and password (10–72 bytes).");
        const rows = await query(
          "INSERT INTO accounts VALUES (?,?,?) ON CONFLICT DO NOTHING RETURNING email",
          [email, name, await hash(b.password, 12)],
        );
        if (!rows.length) return bad("Email already registered");
      }
      return json({ ok: true });
    }
    const user = (await auth())?.user;
    if (!user?.email) return bad("Please sign in", 401);
    if (op === "coupon") {
      const [c] = await query("SELECT percent FROM coupons WHERE code=?", [
        code,
      ]);
      return c ? json(c) : bad("Invalid coupon");
    }
    if (user.id !== "staff") {
      if (op === "order") {
        if (
          !/^[+0-9 ()-]{8,20}$/.test(text("phone")) ||
          !b.cart ||
          Object.keys(b.cart).length > 100
        )
          return bad("Check phone number and cart");
        return json({
          id: await purchase(user.email, text("phone"), b.cart, code),
        });
      }
      if (op === "review") {
        const comment = text("comment"),
          rating = Number(b.rating);
        const orders = await query(
          "SELECT items FROM purchases WHERE email=? AND status='Collected'",
          [user.email],
        );
        if (
          !orders.some((o) =>
            JSON.parse(o.items).some((i: { sku: string }) => i.sku === sku),
          ) ||
          !comment ||
          ![1, 2, 3, 4, 5].includes(rating)
        )
          return bad("Reviews require a collected order and a rating.");
        await query(
          "INSERT INTO reviews VALUES (?,?,?,?) ON CONFLICT(sku,email) DO UPDATE SET rating=excluded.rating,comment=excluded.comment RETURNING sku",
          [sku, user.email, rating, comment],
        );
        return json({ ok: true });
      }
      return bad("Staff only", 403);
    }
    if (op === "status" && stages.includes(b.status)) {
      await query("UPDATE purchases SET status=? WHERE id=? RETURNING id", [
        b.status,
        text("id"),
      ]);
    } else if (op === "product") {
      const [price, mrp, stock] = [
        Number(b.price),
        Number(b.mrp),
        Number(b.stock),
      ];
      if (
        ![price, mrp, stock].every(
          (n) => Number.isInteger(n) && n >= 0 && n <= 10000000,
        ) ||
        mrp < price ||
        !name ||
        !price
      )
        return bad("Check product fields");
      await query(
        "UPDATE products SET model=?,price=?,mrp=?,stock=?,description=? WHERE sku=? RETURNING sku",
        [name, price, mrp, stock, text("description"), sku],
      );
    } else if (
      op === "discount" &&
      /^[A-Z0-9-]{2,24}$/.test(code) &&
      Number.isInteger(+b.percent) &&
      +b.percent >= 1 &&
      +b.percent <= 90
    ) {
      await query(
        "INSERT INTO coupons VALUES (?,?) ON CONFLICT(code) DO UPDATE SET percent=excluded.percent RETURNING code",
        [code, +b.percent],
      );
    } else if (op === "remove")
      await query("DELETE FROM coupons WHERE code=? RETURNING code", [code]);
    else if (op === "settings") {
      for (const key of ["address", "hours", "contact", "notice"])
        if (key in b)
          await query(
            "INSERT INTO settings VALUES (?,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value RETURNING id",
            [key, text(key)],
          );
    } else return bad("Check the submitted values");
    return json({ ok: true });
  } catch (e) {
    if (e instanceof Invalid) return bad(e.message);
    return failure();
  }
}
