"use client";
import { useState } from "react";
import { PanelLeft } from "lucide-react";
import { useShop } from "./state";
import { Orders, Account } from "./Commerce";
import { money, stages, title } from "../lib/shared";
import { Button } from "./ui/button";
export default function Admin() {
  const { data, send, busy } = useShop();
  const [tab, set] = useState("Overview"),
    [q, search] = useState(""),
    [closed, collapse] = useState(false),
    [status, filter] = useState(""),
    [days, range] = useState(7);
  if (!data!.user) return <Account />;
  if (!data!.admin) return <p>Staff access required.</p>;
  const {
    orders,
    customers,
    products,
    coupons,
    settings,
    enquiries,
    subscribers,
  } = data!;
  const collected = orders.filter((o) => o.status === "Collected");
  const income = collected.reduce((s, o) => s + o.total, 0);
  const chart = Array.from({ length: days }, (_, i) => {
    const date = new Date(Date.now() - (days - i - 1) * 86400000)
      .toISOString()
      .slice(0, 10);
    return {
      date,
      sum: collected
        .filter((o) => o.created.startsWith(date))
        .reduce((s, o) => s + o.total, 0),
    };
  });
  const match = (row: unknown) =>
    JSON.stringify(row).toLowerCase().includes(q.toLowerCase());
  const submit = (op: string) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send({ op, ...Object.fromEntries(new FormData(e.currentTarget)) }, "Saved");
  };
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <aside className="flex lg:flex-col flex-wrap gap-2 self-start">
        <Button
          variant="icon"
          aria-label="Toggle sidebar"
          onClick={() => collapse(!closed)}
        >
          <PanelLeft />
        </Button>
        {!closed &&
          [
            "Overview",
            "Orders",
            "Products",
            "Inventory",
            "Customers",
            "Coupons",
            "Showroom",
            "Reports",
            "Settings",
          ].map((k) => (
            <button
              className="text-left p-2 rounded-lg"
              key={k}
              aria-pressed={tab === k}
              onClick={() => {
                set(k);
                search("");
              }}
            >
              {k}
            </button>
          ))}
      </aside>
      <section className="flex-1 min-w-0 space-y-5">
        <h2>{tab}</h2>
        {["Orders", "Products", "Inventory", "Customers", "Showroom"].includes(
          tab,
        ) && (
          <input
            placeholder="Search records"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        )}
        {["Overview", "Reports"].includes(tab) && (
          <>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                ["Collected value", money(income)],
                ["Orders", orders.length],
                ["Customers", customers.length],
              ].map(([k, v]) => (
                <div className="panel" key={k}>
                  {k}
                  <h3>{v}</h3>
                </div>
              ))}
            </div>
            <div className="panel space-y-4">
              <h3>Collected value by order date · UTC</h3>
              <select
                aria-label="Period"
                value={days}
                onChange={(e) => range(+e.target.value)}
              >
                <option value="7">7 days</option>
                <option value="30">30 days</option>
              </select>
              <div className="flex gap-1 items-end h-40">
                {chart.map((x) => (
                  <button
                    title={x.date + " · " + money(x.sum)}
                    aria-label={x.date + " " + money(x.sum)}
                    key={x.date}
                    onClick={() => {
                      set("Orders");
                      search(x.date);
                      filter("Collected");
                    }}
                    className="flex-1 bg-blue-500 rounded-t"
                    style={{
                      height:
                        Math.max(
                          2,
                          (x.sum / Math.max(1, ...chart.map((y) => y.sum))) *
                            100,
                        ) + "%",
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between">
                <small>{chart[0].date}</small>
                <small>{chart.at(-1)!.date}</small>
              </div>
            </div>
            <a
              className="accent"
              download="orders.csv"
              href={
                "data:text/csv;charset=utf-8," +
                encodeURIComponent(
                  [
                    "Order,Date,Status,INR",
                    ...orders.map((o) =>
                      [o.id, o.created, o.status, o.total].join(","),
                    ),
                  ].join("\n"),
                )
              }
            >
              Export order report ↓
            </a>
            <p>
              Low stock ·{" "}
              {products
                .filter((p) => p.stock < 4)
                .map(title)
                .join(", ") || "None"}
            </p>
          </>
        )}
        {tab === "Orders" && (
          <>
            <select
              aria-label="Filter status"
              value={status}
              onChange={(e) => filter(e.target.value)}
            >
              <option value="">All statuses</option>
              {stages.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
            <Orders
              staff
              rows={orders
                .filter(match)
                .filter((o) => !status || o.status === status)}
            />
          </>
        )}
        {["Inventory", "Products"].includes(tab) &&
          products.filter(match).map((p) => (
            <details key={p.sku} className="panel">
              <summary>
                {p.sku} · {title(p)} · {money(p.price)} · {p.stock} units
              </summary>
              <form
                onSubmit={submit("product")}
                className="grid gap-3 mt-4 sm:grid-cols-2"
              >
                <input type="hidden" name="sku" value={p.sku} />
                {Object.entries({
                  name: p.model,
                  price: p.price,
                  mrp: p.mrp,
                  stock: p.stock,
                  description: p.description,
                }).map(([key, v]) => (
                  <label key={key}>
                    {key}
                    <input
                      name={key}
                      required
                      type={typeof v === "number" ? "number" : "text"}
                      defaultValue={v}
                    />
                  </label>
                ))}
                <Button disabled={busy}>Save product</Button>
              </form>
            </details>
          ))}
        {tab === "Customers" && (
          <>
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {customers.filter(match).map((c) => (
                  <tr key={c.email}>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3>Newsletter subscribers</h3>
            {subscribers.filter(match).map((s) => (
              <p key={s.email}>{s.email}</p>
            ))}
          </>
        )}
        {tab === "Coupons" && (
          <>
            <form onSubmit={submit("discount")} className="panel space-y-4">
              <input name="code" placeholder="Code" required />
              <input
                name="percent"
                type="number"
                min="1"
                max="90"
                placeholder="Discount %"
                required
              />
              <Button disabled={busy}>Save coupon</Button>
            </form>
            {coupons.map((c) => (
              <p key={c.code}>
                {c.code} · {c.percent}%{" "}
                <button
                  className="accent"
                  onClick={() => send({ op: "remove", code: c.code })}
                >
                  Remove
                </button>
              </p>
            ))}
          </>
        )}
        {["Showroom", "Settings"].includes(tab) && (
          <form
            key={tab}
            onSubmit={submit("settings")}
            className="panel space-y-4"
          >
            {(tab === "Settings"
              ? ["notice"]
              : ["address", "hours", "contact"]
            ).map((k) => (
              <label className="block" key={k}>
                {k}
                <input name={k} defaultValue={settings[k]} />
              </label>
            ))}
            <Button disabled={busy}>Save</Button>
          </form>
        )}
        {tab === "Showroom" && (
          <>
            <h3>Enquiries</h3>
            {enquiries.filter(match).map((r, i) => (
              <p key={i}>
                {r.name} · {r.email} · {r.message}
              </p>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
