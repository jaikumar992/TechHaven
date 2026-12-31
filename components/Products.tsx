"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  GitCompareArrows,
  Eye,
  Plus,
  Check,
  Star,
  ZoomIn,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../lib/catalog";
import { money, title, product, route, stock } from "../lib/shared";
import { useShop } from "./state";
import { Button } from "./ui/button";
export function Cost({ p }: { p: Product }) {
  return (
    <div className="flex gap-2 flex-wrap items-center">
      <b>{money(p.price)}</b>
      {p.mrp > p.price && <del className="muted text-sm">{money(p.mrp)}</del>}
    </div>
  );
}
export function Picks({ p }: { p: Product }) {
  const { saved, compare, toggle } = useShop();
  return (
    <>
      {(["saved", "compare"] as const).map((k) => {
        const active = (k === "saved" ? saved : compare).includes(p.sku);
        return (
          <Button
            key={k}
            variant="icon"
            aria-label={(k === "saved" ? "Wishlist " : "Compare ") + title(p)}
            aria-pressed={active}
            onClick={() => toggle(k, p.sku)}
          >
            <span key={String(active)} className="pop">
              {k === "saved" ? (
                <Heart size={18} fill={active ? "currentColor" : "none"} />
              ) : (
                <GitCompareArrows size={18} />
              )}
            </span>
          </Button>
        );
      })}
    </>
  );
}
export function Buy({ p, full = false }: { p: Product; full?: boolean }) {
  const { cart, qty, show } = useShop(),
    n = cart[p.sku] || 0;
  return (
    <Button
      aria-label={"Add to cart " + title(p)}
      disabled={!p.stock || n >= p.stock}
      onClick={() => {
        qty(p, n + 1);
        show("cart");
      }}
      className={full ? "" : "add"}
    >
      {n ? <Check size={18} /> : <Plus size={18} />}
      {full ? (p.stock ? "Add to cart" : "Unavailable") : null}
    </Button>
  );
}
export function Grid({
  rows,
  compare = false,
}: {
  rows: Product[];
  compare?: boolean;
}) {
  const { show, data } = useShop();
  if (!rows.length)
    return (
      <div className="panel">
        No products here yet.{" "}
        <Link className="accent" href={route("shop")}>
          Explore the catalog →
        </Link>
      </div>
    );
  return (
    <div className="products">
      {rows.map((p) => {
        const reviews = data!.reviews.filter((r) => r.sku === p.sku);
        return (
          <article key={p.sku} className="card">
            <Link href={product(p)} className="frame">
              <img loading="lazy" src={"/" + p.image} alt={title(p)} />
              {p.sku === "TH-101" && (
                <img loading="lazy" src="/studio.webp" alt="" className="alt" />
              )}
            </Link>
            <div className="tools">
              <Picks p={p} />
              <Button
                variant="icon"
                aria-label={"Quick view " + title(p)}
                onClick={() => show(p.sku)}
              >
                <Eye size={18} />
              </Button>
            </div>
            {p.mrp > p.price && (
              <small className="badge">
                −{Math.round((1 - p.price / p.mrp) * 100)}%
              </small>
            )}
            <div className="p-3 sm:p-5">
              <div className="flex justify-between gap-1 flex-wrap text-xs muted">
                <span>{p.brand}</span>
                {reviews.length > 0 && (
                  <span className="flex gap-1">
                    <Star size={14} />
                    {(
                      reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
                    ).toFixed(1)}
                  </span>
                )}
              </div>
              <h3 className="mt-1 mb-3">
                <Link href={product(p)}>{p.model}</Link>
              </h3>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <Cost p={p} />
                <Buy p={p} />
              </div>
              <small className="muted">{stock(p)}</small>
              {compare && (
                <div className="divide-y mt-3">
                  {[p.category, p.a, p.b, p.sku].map((v) => (
                    <p key={v} className="py-3">
                      {v}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Details({ p, quick = false }: { p: Product; quick?: boolean }) {
  const { toggle, show, data, recent, send, busy } = useShop();
  const [index, select] = useState(0),
    [zoom, set] = useState(false);
  const images =
    p.sku === "TH-101" ? ["/studio.webp", "/" + p.image] : ["/" + p.image];
  const reviews = data!.reviews.filter((r) => r.sku === p.sku);
  useEffect(() => {
    if (!quick) toggle("recent", p.sku);
  }, [p.sku, quick, toggle]);
  let start = 0;
  return (
    <>
      <div className={quick ? "space-y-5" : "detail"}>
        <div className="self-start md:sticky md:top-28">
          <button
            className="gallery"
            aria-label="Magnify image"
            onClick={() => set(!zoom)}
            onTouchStart={(e) => (start = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (Math.abs(start - e.changedTouches[0].clientX) > 35)
                select((index + 1) % images.length);
            }}
          >
            <img
              className={zoom ? "zoom" : ""}
              src={images[index]}
              alt={title(p)}
            />
            <ZoomIn />
          </button>
          <div className="flex gap-3 mt-3">
            {images.map((img, i) => (
              <button
                key={img}
                aria-label={"Image " + (i + 1)}
                aria-pressed={i === index}
                onClick={() => {
                  select(i);
                  set(false);
                }}
              >
                <img
                  className="size-14 object-contain rounded-xl"
                  src={img}
                  alt=""
                />
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <small className="eyebrow">
            {p.category} / {p.sku}
          </small>
          <h2>{title(p)}</h2>
          <Cost p={p} />
          <p>{p.description}</p>
          <div className="panel">
            {p.a} · {p.b}
            <p className="mt-3">{stock(p)} · Showroom collection</p>
          </div>
          <div className="flex items-center gap-2">
            <Picks p={p} />
            <Link
              className="accent"
              onClick={() => show("")}
              href={route("contact", { sku: p.sku })}
            >
              Enquire ↗
            </Link>
          </div>
          <div className={"flex gap-2 flex-wrap " + (quick ? "" : "mobileBuy")}>
            <Buy p={p} full />
            {quick ? (
              <Link
                onClick={() => show("")}
                className="btn outlineBtn"
                href={product(p)}
              >
                Details <ArrowUpRight size={16} />
              </Link>
            ) : (
              p.stock > 0 && (
                <Link
                  className="btn outlineBtn"
                  href={route("checkout", { sku: p.sku })}
                >
                  Buy now
                </Link>
              )
            )}
          </div>
          {!quick && (
            <>
              <h3>Customer reviews</h3>
              {reviews.length ? (
                reviews.map((r, i) => (
                  <p key={i}>
                    ★ {r.rating} · {r.comment}
                  </p>
                ))
              ) : (
                <p className="muted">No verified reviews yet.</p>
              )}
              {data?.orders.some(
                (o) =>
                  o.status === "Collected" &&
                  JSON.parse(o.items).some(
                    (x: { sku: string }) => x.sku === p.sku,
                  ),
              ) && (
                <form
                  className="space-y-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(
                      {
                        op: "review",
                        sku: p.sku,
                        ...Object.fromEntries(new FormData(e.currentTarget)),
                      },
                      "Review saved",
                    );
                  }}
                >
                  <select name="rating" aria-label="Stars">
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                  <input
                    required
                    name="comment"
                    maxLength={500}
                    placeholder="Your review"
                  />
                  <Button disabled={busy}>Save review</Button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
      {!quick && (
        <>
          <h2 className="section">Related products</h2>
          <Grid
            rows={data!.products
              .filter((x) => x !== p)
              .sort(
                (a, b) =>
                  Number(b.category === p.category) -
                  Number(a.category === p.category),
              )
              .slice(0, 4)}
          />
          {recent.length > 1 && (
            <>
              <h2 className="section">Recently viewed</h2>
              <Grid
                rows={data!.products.filter(
                  (x) => recent.includes(x.sku) && x !== p,
                )}
              />
            </>
          )}
        </>
      )}
    </>
  );
}
