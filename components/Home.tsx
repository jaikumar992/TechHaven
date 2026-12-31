"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Headphones,
  SlidersHorizontal,
  MapPin,
  ScanSearch,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useShop } from "./state";
import { Grid } from "./Products";
import { route, product, title, money } from "../lib/shared";
import type { Product } from "../lib/catalog";
import { Visit } from "./Info";

const categories: Record<string, number> = {
  Audio: 1,
  Watches: 2,
  Phones: 3,
  Accessories: 4,
  Gaming: 5,
  Laptops: 8,
  Cameras: 9,
  TVs: 10,
  Tablets: 15,
  Computers: 40,
};
export function Categories({
  compact = false,
  featured = false,
}: {
  compact?: boolean;
  featured?: boolean;
}) {
  const { data, show } = useShop();
  const keys = [...new Set(data!.products.map((p) => p.category))].sort(
    (a, b) => (categories[a] || 100) - (categories[b] || 100),
  );
  return (
    <div className={"departments " + (compact ? "compact" : "")}>
      {keys.slice(0, featured ? 5 : undefined).map((k) => (
        <Link
          className="glass"
          key={k}
          onClick={() => show("")}
          href={route("shop", { category: k })}
        >
          <img
            src={
              categories[k]
                ? "/emerald/" + categories[k] + ".webp"
                : "/" + data!.products.find((p) => p.category === k)!.image
            }
            alt=""
            loading="lazy"
          />
          <div>
            <h3>{k === "Watches" ? "Smartwatches" : k}</h3>
            <small>
              Shop now <ArrowRight size={14} />
            </small>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function Brands() {
  const rows = useShop((s) => s.data!.products);
  return (
    <div className="brands">
      {[...new Set(rows.map((x) => x.brand))].map((b) => {
        const list = rows.filter((p) => p.brand === b);
        return (
          <Link className="glass" key={b} href={route("shop", { brand: b })}>
            <img src={"/" + list[0].image} alt="" />
            <div>
              {b}
              <small>
                {list.length} {list.length === 1 ? "product" : "products"}
              </small>
            </div>
            <ArrowUpRight />
          </Link>
        );
      })}
    </div>
  );
}
export function Showcase() {
  const { data, show } = useShop();
  const reduced = useReducedMotion();
  const [playing, setPlay] = useState(!reduced);
  const [i, go] = useState(0);
  const rows = Array.from(new Set(data!.products.map((x) => x.category))).map(
    (k) => data!.products.find((p) => p.category === k)!,
  );
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => go((n) => (n + 1) % rows.length), 3600);
    return () => clearInterval(id);
  }, [playing, rows.length]);
  const p = rows[i];
  return (
    <div className="reel">
      <AnimatePresence mode="wait">
        <motion.div
          key={p.sku}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <img src={"/" + p.image} alt={title(p)} />
          <p className="eyebrow">
            {p.category} · {i + 1} / {rows.length}
          </p>
          <h3>{title(p)}</h3>
          <p>
            {p.a} · {p.b}
          </p>
          <Link
            className="btn primary"
            href={product(p)}
            onClick={() => show("")}
          >
            View details · {money(p.price)}
          </Link>
        </motion.div>
      </AnimatePresence>
      <div className="flex gap-4 justify-center mt-5">
        <button
          aria-label="Previous"
          onClick={() => go((i + rows.length - 1) % rows.length)}
        >
          <ChevronLeft />
        </button>
        <button
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlay(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button aria-label="Next" onClick={() => go((i + 1) % rows.length)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
function Heading({
  label,
  page,
  action = "View all",
}: {
  label: string;
  page: string;
  action?: string;
}) {
  return (
    <div className="railTitle">
      <h2>{label}</h2>
      <i />
      <Link href={route(page)}>
        {action} <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}
export function Home({ featured }: { featured?: Product }) {
  const { data, show } = useShop(),
    rows = data?.products || [];
  const earbuds =
    rows.find((x) => x.model === "Air Buds") ||
    rows.find((x) => x.category === "Audio");
  return (
    <>
      <section className="powerHero">
        <div className="heroArt">
          <img
            fetchPriority="high"
            src="/emerald/hero.webp"
            alt="Black over-ear headphones with brass accents"
          />
        </div>
        <div className="wrap heroContent">
          <div className="pitch">
            <p className="kicker">Next-gen gadgets</p>
            <h1>
              Power Up
              <br />
              Your <em>World.</em>
            </h1>
            <p className="tag">
              Smart. Sleek. Reliable.
              <br />
              Gadgets that keep you ahead.
            </p>
            <div className="heroActions">
              <Link href={route("shop")} className="btn primary">
                Shop now <ArrowRight size={19} />
              </Link>
              <button className="watch" onClick={() => show("collection")}>
                <span>
                  <Play size={16} fill="currentColor" />
                </span>
                <span>
                  Watch collection<small>Play showcase</small>
                </span>
              </button>
            </div>
          </div>
          <div className="perks">
            {[
              [Headphones, "Audio", "Audio"],
              [SlidersHorizontal, "Filters", "shop"],
              [ScanSearch, "Discover", "discover"],
              [MapPin, "Showroom", "contact"],
            ].map(([Icon, label, key]) => {
              const Glyph = Icon as typeof MapPin;
              return (
                <Link
                  key={String(key)}
                  href={
                    key === "Audio"
                      ? route("shop", { category: "Audio" })
                      : route(String(key))
                  }
                >
                  <Glyph size={18} />
                  {String(label)}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {data && (
        <div className="wrap">
          <Heading
            label="Shop by Category"
            action="View all categories"
            page="categories"
          />
          <Categories featured />
          {earbuds && (
            <section className="spotlight glass">
              <img
                src="/emerald/11.webp"
                loading="lazy"
                alt="White wireless earbuds"
              />
              <div>
                <p className="kicker">New arrival</p>
                <h2>
                  Small Size.
                  <br />
                  Big <em>Performance.</em>
                </h2>
                <p>Take your sound anywhere.</p>
                <Link className="btn primary" href={product(earbuds)}>
                  Shop now <ArrowRight size={17} />
                </Link>
              </div>
            </section>
          )}
          <Heading label="Product highlights" page="shop" />
          <Grid rows={rows.slice(0, 4)} />
          <Heading label="New arrivals" page="discover" />
          <Grid rows={rows.slice(-4).reverse()} />
          <Heading label="Special offers" page="offers" />
          <Grid
            rows={
              rows.filter((x) => x.price < x.mrp).slice(-8, -4).length
                ? rows.filter((x) => x.price < x.mrp).slice(-8, -4)
                : rows.filter((x) => x.price < x.mrp).slice(0, 4)
            }
          />
          <Heading label="Shop by brand" page="brands" />
          <Brands />
          <div className="section">
            <Visit />
          </div>
        </div>
      )}
    </>
  );
}
