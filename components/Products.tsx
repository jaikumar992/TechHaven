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
export function Grid({ rows }: { rows: Product[] }) {
  const { show } = useShop();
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
        return (
          <article key={p.sku} className="card">
            <Link href={product(p)} className="frame">
              <img loading="lazy" src={"/" + p.image} alt={title(p)} />
              {p.sku === "TH-101" && (
                <img loading="lazy" src="/studio.webp" alt="" className="alt" />
              )}
            </Link>
            <div className="tools">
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
              </div>
              <h3 className="mt-1 mb-3">
                <Link href={product(p)}>{p.model}</Link>
              </h3>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <Cost p={p} />
                <Link className="accent" href={product(p)}>
                  Details ↗
                </Link>
              </div>
              <small className="muted">{stock(p)}</small>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Details({ p, quick = false }: { p: Product; quick?: boolean }) {
  const { show, data } = useShop();
  const [index, select] = useState(0),
    [zoom, set] = useState(false);
  const images =
    p.sku === "TH-101" ? ["/studio.webp", "/" + p.image] : ["/" + p.image];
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
            <p className="mt-3">{stock(p)}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              className="accent"
              onClick={() => show("")}
              href={route("contact", { sku: p.sku })}
            >
              Enquire ↗
            </Link>
          </div>
          {quick && (
            <Link
              className="btn primary"
              onClick={() => show("")}
              href={product(p)}
            >
              View full details
            </Link>
          )}
        </div>
      </div>
      {!quick && (
        <>
          <h2 className="section">Related products</h2>
          <Grid
            rows={data!.products
              .filter((x) => x.sku !== p.sku)
              .sort(
                (a, b) =>
                  Number(b.category === p.category) -
                  Number(a.category === p.category),
              )
              .slice(0, 4)}
          />
        </>
      )}
    </>
  );
}
