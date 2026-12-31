"use client";
import { useState } from "react";
import Link from "next/link";
import { signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { money, route, title, stages } from "../lib/shared";
import type { Order } from "../lib/shared";
import { useShop } from "./state";
import { Button } from "./ui/button";
export function Orders({
  rows,
  staff = false,
}: {
  rows: Order[];
  staff?: boolean;
}) {
  const { send, busy } = useShop();
  return (
    <div className="space-y-4">
      {!rows.length && <p>No orders yet.</p>}
      {rows.map((o) => (
        <details key={o.id} className="panel">
          <summary className="cursor-pointer">
            <b>
              #{o.id.slice(0, 8)} · {money(o.total)}
            </b>{" "}
            · {o.status} · {o.created.slice(0, 10)}
          </summary>
          <p className="my-3">
            {o.email} · {o.phone}
          </p>
          {JSON.parse(o.items).map(
            (p: { sku: string; name: string; n: number; price: number }) => (
              <p key={p.sku}>
                <Link
                  className="accent"
                  href={route("product", { sku: p.sku })}
                >
                  {p.name}
                </Link>{" "}
                × {p.n} · {money(p.price * p.n)}
              </p>
            ),
          )}
          <div className="flex flex-wrap gap-2 my-4">
            {stages.map((v, i) => (
              <small
                key={v}
                className={i <= stages.indexOf(o.status) ? "accent" : "muted"}
              >
                {i + 1}. {v}
              </small>
            ))}
          </div>
          {staff && (
            <select
              aria-label="Order status"
              disabled={busy}
              value={o.status}
              onChange={(e) =>
                send(
                  { op: "status", id: o.id, status: e.target.value },
                  "Order updated",
                )
              }
            >
              {stages.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          )}
        </details>
      ))}
    </div>
  );
}
export function Account() {
  const { data, notify, refresh } = useShop();
  const [register, set] = useState(false),
    [loading, wait] = useState(false);
  const user = data!.user;
  if (user)
    return (
      <section className="space-y-6">
        <div className="panel flex items-center flex-wrap gap-5">
          <h3 className="mr-auto">
            {user.name} · {user.email}
          </h3>
          {data!.admin && (
            <Link className="accent" href={route("admin")}>
              Open dashboard
            </Link>
          )}
          <Button
            variant="outline"
            onClick={() =>
              signOut({ redirect: false }).then(() => location.assign("/"))
            }
          >
            Sign out
          </Button>
        </div>
        <h2>Order history & tracking</h2>
        <Orders rows={data!.orders} />
      </section>
    );
  return (
    <form
      className="panel max-w-lg mx-auto space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const info = Object.fromEntries(new FormData(e.currentTarget));
        wait(true);
        try {
          if (register) {
            const r = await fetch("/api/store", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...info, op: "register" }),
            });
            if (!r.ok) return notify((await r.json()).error);
          }
          const r = await signIn("credentials", { ...info, redirect: false });
          if (!r?.ok || r.error)
            return notify("Unable to sign in. Check email and password.");
          await refresh();
          notify("Signed in");
        } catch {
          notify("Sign-in service unavailable");
        } finally {
          wait(false);
        }
      }}
    >
      <h2>{register ? "Create account" : "Sign in"}</h2>
      {register && (
        <input
          name="name"
          required
          placeholder="Full name"
          autoComplete="name"
        />
      )}
      <input
        type="email"
        name="email"
        required
        placeholder="Email"
        autoComplete="email"
      />
      <input
        type="password"
        name="password"
        required
        minLength={register ? 10 : 1}
        placeholder={register ? "Password · 10+ characters" : "Password"}
        autoComplete={register ? "new-password" : "current-password"}
      />
      <Button disabled={loading}>
        {loading ? "Please wait…" : register ? "Register" : "Sign in"}
      </Button>
      <button
        type="button"
        className="block accent"
        onClick={() => set(!register)}
      >
        {register ? "Already registered? Sign in" : "Create an account"}
      </button>
    </form>
  );
}
export function Cart({
  checkout = false,
  sku,
}: {
  checkout?: boolean;
  sku?: string;
}) {
  const { data, cart, qty, show, busy, send, notify } = useShop();
  const router = useRouter();
  const [discount, apply] = useState({ code: "", percent: 0 });
  const [step, set] = useState(1),
    [phone, change] = useState("");
  const contents = sku ? { [sku]: 1 } : cart;
  const rows = data!.products.filter((x) => contents[x.sku]);
  const total = rows.reduce((sum, x) => sum + x.price * contents[x.sku], 0);
  const valid = rows.every((p) => p.stock >= contents[p.sku]);
  if (!rows.length)
    return (
      <div>
        Your bag is empty.{" "}
        <Link className="accent" href={route("shop")} onClick={() => show("")}>
          Browse products →
        </Link>
      </div>
    );
  if (checkout && !data!.user)
    return (
      <>
        <p className="text-center mb-6">
          Sign in to continue to pickup details.
        </p>
        <Account />
      </>
    );
  if (checkout && data!.admin)
    return <p>Use a customer account to check out.</p>;
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {checkout && (
        <p className="eyebrow">
          {step === 1 ? "01 / 02 · Pickup details" : "02 / 02 · Review order"}
        </p>
      )}
      {rows.map((p) => (
        <div key={p.sku} className="lineItem">
          <img src={"/" + p.image} alt="" />
          <div className="grow">
            <b>{title(p)}</b>
            <p>
              {money(p.price)} × {contents[p.sku]}
            </p>
          </div>
          {!checkout && (
            <div className="flex gap-2 items-center">
              <Button
                variant="icon"
                aria-label="Decrease"
                onClick={() => qty(p, contents[p.sku] - 1)}
              >
                −
              </Button>
              {contents[p.sku]}
              <Button
                variant="icon"
                aria-label="Increase"
                onClick={() => qty(p, contents[p.sku] + 1)}
              >
                +
              </Button>
            </div>
          )}
        </div>
      ))}
      {!valid && <p>Insufficient stock. Adjust the cart.</p>}
      {checkout && step === 1 && (
        <form
          className="flex gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const code = String(new FormData(e.currentTarget).get("code"))
              .trim()
              .toUpperCase();
            const r = await send({ op: "coupon", code });
            if (r) apply({ code, percent: r.percent });
          }}
        >
          <input placeholder="Coupon code" name="code" required />
          <Button variant="outline">Apply</Button>
        </form>
      )}
      {discount.percent > 0 && (
        <button onClick={() => apply({ code: "", percent: 0 })}>
          {discount.code} · −{discount.percent}% ×
        </button>
      )}
      <h3>Total · {money(Math.round(total * (1 - discount.percent / 100)))}</h3>
      {checkout ? (
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            if (step === 1) {
              set(2);
              return;
            }
            const result = await send({
              op: "order",
              cart: contents,
              code: discount.code,
              phone,
            });
            if (result) {
              if (!sku) useShop.setState({ cart: {} });
              notify("Order received #" + result.id.slice(0, 8));
              router.push(route("account"));
            }
          }}
        >
          <p>Showroom collection · Pay at pickup</p>
          <p>
            {data!.settings.address ||
              "Contact the showroom for the collection address."}
          </p>
          {step === 1 ? (
            <input
              required
              type="tel"
              placeholder="Phone number"
              minLength={8}
              maxLength={20}
              value={phone}
              onChange={(e) => change(e.target.value)}
            />
          ) : (
            <p>
              {phone}{" "}
              <button type="button" className="accent" onClick={() => set(1)}>
                Edit
              </button>
            </p>
          )}
          <Button disabled={!valid || busy}>
            {step === 1
              ? "Review order"
              : data!.demo
                ? "Place demo order"
                : "Place pickup order"}
          </Button>
        </form>
      ) : (
        <div className="flex flex-wrap items-center gap-4">
          <Link href={route("cart")} onClick={() => show("")}>
            View cart
          </Link>
          {valid && (
            <Link
              href={route("checkout")}
              className="btn primary"
              onClick={() => show("")}
            >
              Checkout →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
