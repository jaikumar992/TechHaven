"use client";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowRight, Headphones } from "lucide-react";
import { useShop } from "./state";
import { Grid } from "./Products";
import { route, title, money, product } from "../lib/shared";
import { Visit } from "./Info";
import { Button } from "./ui/button";
export function Categories({ compact = false }: { compact?: boolean }) {
  const { data, show } = useShop();
  const categories = [...new Set(data!.products.map((p) => p.category))];
  return (
    <div className={compact ? "cat compact" : "cat"}>
      {categories.map((name) => {
        const p = data!.products.find((p) => p.category === name)!;
        return (
          <Link
            key={name}
            onClick={() => show("")}
            href={route("shop", { category: name })}
          >
            <img loading="lazy" src={"/" + p.image} alt="" />
            <span>
              {name}
              <ArrowUpRight />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
function Heading({ children, page }: { children: string; page: string }) {
  return (
    <div className="section flex justify-between gap-3 items-center">
      <h2>{children}</h2>
      <Link className="accent shrink-0 text-sm" href={route(page)}>
        View all ↗
      </Link>
    </div>
  );
}
export function Brands() {
  return (
    <div className="brands">
      {[...new Set(useShop((s) => s.data!.products).map((p) => p.brand))].map(
        (b) => (
          <Link key={b} href={route("shop", { brand: b })}>
            {b}
          </Link>
        ),
      )}
    </div>
  );
}
export function Home({
  featured,
}: {
  featured?: import("../lib/catalog").Product;
}) {
  const { data, send, busy } = useShop();
  const rows = data?.products ?? [],
    p = rows.find((x) => x.sku === "TH-101") || rows[0] || featured;
  if (!p) return <p>Catalog is empty.</p>;
  const hero = p.sku === "TH-101" ? "/studio.webp" : "/" + p.image;
  const frames = [title(p), p.a, p.b, p.description, money(p.price)];
  const deals = rows.filter((x) => x.mrp > x.price);
  return (
    <>
      <Hero p={p} />
      {data && (
        <>
          <div className="wrap" id="discover">
            <Heading page="categories">Shop by category</Heading>
            <Categories />
            <Heading page="shop">Trending now</Heading>
            <Grid rows={rows.slice(0, 4)} />
          </div>
          <section className="story">
            <div className="storyScene wrap">
              <div className="eyebrow">
                {p.brand} / {p.category}
              </div>
              <img loading="lazy" src={hero} alt={title(p)} />
              <div className="steps">
                {frames.map((v, i) => (
                  <div className="step" key={i}>
                    <small>0{i + 1} / 05</small>
                    <h2>{v}</h2>
                    {i === 4 && (
                      <Link
                        className="btn primary mt-4"
                        href={
                          p.stock
                            ? route("checkout", { sku: p.sku })
                            : product(p)
                        }
                      >
                        {p.stock ? "Buy now" : "View details"}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div className="wrap">
            <h2 className="section">Curated collections</h2>
            <div className="cat curated">
              {["Laptops", "Cameras", "Watches"].map((v, i) => {
                const x = rows.find((y) => y.category === v);
                return (
                  x && (
                    <Link key={v} href={route("shop", { category: v })}>
                      <img loading="lazy" src={"/" + x.image} alt="" />
                      <span>
                        {["The creative desk", "In focus", "On the move"][i]}
                        <ArrowUpRight />
                      </span>
                    </Link>
                  )
                );
              })}
            </div>
            <Heading page="new">New arrivals</Heading>
            <Grid rows={rows.slice(-4).reverse()} />
            {!!deals.length && (
              <section className="promo section">
                <div>
                  <small className="eyebrow">Special offers</small>
                  <h2 className="mt-3">Explore price drops.</h2>
                </div>
                <Link href={route("offers")} className="btn primary">
                  Shop offers <ArrowRight size={17} />
                </Link>
              </section>
            )}
            <Heading page="shop">Bestsellers</Heading>
            <div className="best">
              {rows.slice(0, 4).map((x, i) => (
                <Link key={x.sku} href={product(x)}>
                  <small>0{i + 1}</small>
                  <img loading="lazy" src={"/" + x.image} alt="" />
                  <b>{title(x)}</b>
                  <span>{money(x.price)}</span>
                  <ArrowUpRight />
                </Link>
              ))}
            </div>
            <div className="panel section flex flex-wrap gap-5 justify-between items-center">
              <div>
                <h2>Side by side.</h2>
                <p className="muted mt-2">
                  Select the compare icon on up to four products.
                </p>
              </div>
              <Link href={route("compare")} className="btn outlineBtn">
                Compare products →
              </Link>
            </div>
            <Heading page="brands">Shop by brand</Heading>
            <Brands />
            <div className="section grid md:grid-cols-2 gap-5">
              <Visit />
              <section className="panel">
                <h3>Verified customer reviews</h3>
                {data!.reviews.length ? (
                  data!.reviews.slice(-3).map((r, i) => (
                    <p className="mt-4" key={i}>
                      ★ {r.rating} · {rows.find((x) => x.sku === r.sku)?.model}{" "}
                      — {r.comment}
                    </p>
                  ))
                ) : (
                  <p className="muted mt-4">
                    Reviews appear after customers collect and review their
                    orders.
                  </p>
                )}
              </section>
            </div>
            <form
              className="section panel flex flex-wrap gap-4 items-center"
              onSubmit={async (e) => {
                e.preventDefault();
                const f = e.currentTarget;
                if (
                  await send(
                    { op: "subscribe", email: new FormData(f).get("email") },
                    data!.demo ? "Saved for this demo session" : "Subscribed",
                  )
                )
                  f.reset();
              }}
            >
              <h3 className="mr-auto">News and product releases</h3>
              <input
                className="max-w-sm"
                name="email"
                type="email"
                required
                placeholder="Email address"
                aria-label="Newsletter email"
              />
              <Button disabled={busy}>Subscribe</Button>
            </form>
          </div>
        </>
      )}
    </>
  );
}

export function Hero({ p }: { p: import("../lib/catalog").Product }) {
  const hero = p.sku === "TH-101" ? "/studio.webp" : "/" + p.image;
  return (
    <section className="hero">
      <div className="aura" />
      <div className="heroInner wrap">
        <div className="intro">
          <div className="eyebrow flex items-center gap-3">
            <span className="signal" />
            The sound collection
          </div>
          <h1>
            <span>Sound in</span>
            <span>
              pure <em>form.</em>
            </span>
          </h1>
          <p>
            {title(p)}. {p.description}
          </p>
          <div className="actions flex flex-wrap gap-3">
            <Link
              href={route("shop", { category: p.category })}
              className="btn primary"
            >
              Shop collection <ArrowRight size={18} />
            </Link>
            <Link className="btn outlineBtn" href={product(p)}>
              Explore product <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="art">
          <div className="orbit" />
          <img
            src={hero}
            fetchPriority="high"
            alt={title(p)}
            className="heroImage"
          />
          <div className="shadowOval" />
        </div>
        <div className="heroFoot">
          <a
            href="#discover"
            className="flex gap-3 items-center text-xs uppercase tracking-widest"
          >
            <ArrowDown size={16} />
            Scroll to explore
          </a>
          <Link className="flex gap-3 items-center" href={product(p)}>
            <Headphones size={19} />
            <b>{title(p)}</b>
            <span>{money(p.price)}</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
