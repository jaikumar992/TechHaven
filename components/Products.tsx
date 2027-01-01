"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Trash2,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  path,
  products,
  matches,
  money,
  categories,
  brands,
  type Product,
} from "../lib/catalog";
import { useBasket } from "./Shell";
export function Price({ p }: { p: Product }) {
  return (
    <div className="price">
      <b>{money(p.price)}</b>
      {p.price < p.mrp && <del>{money(p.mrp)}</del>}
    </div>
  );
}
function Like({ p }: { p: Product }) {
  const { favorite, likes } = useBasket(),
    on = likes.includes(p.id);
  return (
    <button
      className="icon like"
      aria-label={"Wishlist " + p.name}
      aria-pressed={on}
      onClick={() => favorite(p.id)}
    >
      <Heart size={18} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
function Add({ p, n = 1 }: { p: Product; n?: number }) {
  const { change, bag, notify } = useBasket(),
    count = bag[p.id] || 0;
  return (
    <button
      className="btn add"
      disabled={!p.stock || count >= p.stock}
      onClick={() => {
        if (count + n > p.stock)
          return notify("Only " + (p.stock - count) + " more available");
        change(p, count + n);
        notify("Added to cart");
      }}
    >
      <ShoppingBag size={16} />
      {!p.stock
        ? "Sold out"
        : count >= p.stock
          ? "Limit reached"
          : "Add to cart"}
    </button>
  );
}
const rating = (p: Product) => (
  <span className="rating">
    <Star size={13} fill="currentColor" />
    {p.rating.toFixed(1)}
  </span>
);
const deal = (p: Product) =>
  p.price < p.mrp && (
    <span className="deal">−{Math.round((1 - p.price / p.mrp) * 100)}%</span>
  );
export function Card({ p }: { p: Product }) {
  return (
    <article className="card">
      <div className="photo">
        <Link href={path(p)} aria-label={"View " + p.name}>
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            width={280}
            height={280}
          />
        </Link>
        {deal(p)}
        <Like p={p} />
        <Dialog.Root>
          <Dialog.Trigger className="peek">Quick view</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="veil" />
            <Dialog.Content
              className="drawer"
              data-lenis-prevent
              aria-describedby={undefined}
            >
              <div className="spread">
                <Dialog.Title>{p.name}</Dialog.Title>
                <Dialog.Close aria-label="Close preview" className="icon">
                  ✕
                </Dialog.Close>
              </div>
              <img
                src={p.image}
                alt={p.name}
                style={{ height: "28vh", marginInline: "auto" }}
              />
              <Price p={p} />
              <p>{p.description}</p>
              <div className="row">
                <Add p={p} />
                <Dialog.Close asChild>
                  <Link href={path(p)}>Full details →</Link>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      <div className="cardInfo">
        <div className="spread">
          <small>{p.brand}</small>
          {rating(p)}
        </div>
        <h3>
          <Link href={path(p)}>{p.name}</Link>
        </h3>
        <Price p={p} />
        <div className="spread actions">
          <Add p={p} />
          <Link className="detailLink" href={path(p)}>
            Details <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
export function Grid({ rows }: { rows: Product[] }) {
  return (
    <div className="gridProducts">
      {rows.map((p) => (
        <Card key={p.id} p={p} />
      ))}
    </div>
  );
}
export function Trending() {
  const [index, set] = useState(0);
  const items = [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 10);
  function move(dir: number) {
    const el = document.getElementById("trending")!;
    el.scrollBy({
      left: dir * (el.firstElementChild!.clientWidth + 20),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="blockSection reveal">
      <div className="spread">
        <h2>Bestsellers</h2>
        <div className="row">
          <button
            aria-label="Previous products"
            className="icon framed"
            disabled={index === 0}
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next products"
            disabled={index === 2}
            className="icon framed"
            onClick={() => move(1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        id="trending"
        onScroll={(e) => {
          const el = e.currentTarget;
          set(
            el.scrollLeft < 2
              ? 0
              : el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
                ? 2
                : 1,
          );
        }}
      >
        {items.map((p) => (
          <Card p={p} key={p.id} />
        ))}
      </div>
    </section>
  );
}
function Empty({ children }: { children: string }) {
  return (
    <div className="panel empty">
      <h2>{children}</h2>
      <Link className="btn" href="/shop">
        Explore products <ArrowRight size={17} />
      </Link>
    </div>
  );
}
export function Shop({ offers = false }: { offers?: boolean }) {
  const params = useSearchParams();
  const defaults = {
    q: "",
    category: "",
    brand: "",
    min: "",
    max: "",
    rating: "",
    stock: "",
    sort: "",
  };
  const [filters, set] = useState({
      ...defaults,
      sort: params.get("sort") || "",
      q: params.get("q") || "",
      brand: params.get("brand") || "",
      category: params.get("category") || "",
    }),
    [limit, more] = useState(12);
  useEffect(() => {
    set({
      ...defaults,
      sort: params.get("sort") || "",
      q: params.get("q") || "",
      brand: params.get("brand") || "",
      category: params.get("category") || "",
    });
    more(12);
  }, [params]);
  function field(k: keyof typeof defaults) {
    return {
      value: filters[k],
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
      ) => {
        set({ ...filters, [k]: e.target.value });
        more(12);
      },
    };
  }
  const f = filters;
  const rows = products.filter(
    (p) =>
      (!offers || p.price < p.mrp) &&
      matches(p, f.q) &&
      (!f.brand || p.brand === f.brand) &&
      (!f.category || p.category === f.category) &&
      p.price >= Number(f.min) &&
      (!f.max || p.price <= Number(f.max)) &&
      p.rating >= Number(f.rating) &&
      (!f.stock || Boolean(p.stock) === (f.stock === "yes")),
  );
  if (f.sort)
    rows.sort((a, b) =>
      f.sort === "low"
        ? a.price - b.price
        : f.sort === "high"
          ? b.price - a.price
          : f.sort === "new"
            ? b.id - a.id
            : b.popularity - a.popularity,
    );
  return (
    <>
      <div className="filters panel">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products…"
          {...field("q")}
        />
        <select aria-label="Category" {...field("category")}>
          <option value="">All categories</option>
          {categories.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select aria-label="Brand" {...field("brand")}>
          <option value="">All brands</option>
          {brands.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select aria-label="Rating" {...field("rating")}>
          <option value="">Any rating</option>
          {[4, 4.3, 4.5, 4.7, 4.9].map((n) => (
            <option value={n} key={n}>
              {n} stars & up
            </option>
          ))}
        </select>
        <input
          type="number"
          aria-label="Minimum price"
          placeholder="Min ₹"
          min="0"
          {...field("min")}
        />
        <input
          type="number"
          aria-label="Maximum price"
          placeholder="Max ₹"
          min="0"
          {...field("max")}
        />
        <select aria-label="Availability" {...field("stock")}>
          <option value="">Availability</option>
          <option value="yes">In stock</option>
          <option value="no">Out of stock</option>
        </select>
        <select aria-label="Sort" {...field("sort")}>
          <option value="">Sort by</option>
          <option value="low">Price low to high</option>
          <option value="high">Price high to low</option>
          <option value="new">Newest</option>
          <option value="popular">Popularity</option>
        </select>
      </div>
      <div className="spread counts">
        <span aria-live="polite">{rows.length} products</span>
        <button
          className="textlink"
          onClick={() => {
            set(defaults);
            more(12);
          }}
        >
          Clear all filters
        </button>
      </div>
      {rows.length ? (
        <Grid rows={rows.slice(0, limit)} />
      ) : (
        <p>
          No matching products. Try a wider price range or clear your filters.
        </p>
      )}
      {rows.length > limit && (
        <button className="btn secondary more" onClick={() => more(limit + 12)}>
          Load more
        </button>
      )}
    </>
  );
}
function Qty({
  value,
  max,
  change,
}: {
  value: number;
  max: number;
  change: (n: number) => void;
}) {
  return (
    <div className="qty">
      <button
        aria-label="Decrease"
        disabled={value <= 1}
        onClick={() => change(value - 1)}
      >
        −
      </button>
      {value}
      <button
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => change(value + 1)}
      >
        +
      </button>
    </div>
  );
}
export function Detail({ p }: { p: Product }) {
  const reduce = useReducedMotion();
  const [n, set] = useState(1),
    [photo, select] = useState(0),
    [zoom, magnify] = useState(false);
  return (
    <>
      <div className="detail">
        <div>
          <button
            aria-label="Zoom product"
            className="gallery"
            aria-pressed={zoom}
            onClick={() => magnify(!zoom)}
          >
            <motion.img
              key={photo}
              src={p.image}
              alt={p.name}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1, scale: zoom ? 2 : photo ? 1.6 : 1 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
            />
            <ZoomIn />
          </button>
          <div className="row thumbnails">
            {["Full image", "Close-up"].map((v, i) => (
              <button
                key={v}
                aria-label={v}
                aria-pressed={photo === i}
                onClick={() => {
                  magnify(false);
                  select(i);
                }}
              >
                <img
                  src={p.image}
                  alt=""
                  style={{ transform: i ? "scale(1.6)" : "" }}
                />
              </button>
            ))}
          </div>
        </div>
        <div className="stack">
          <small className="eyebrow">
            {p.brand} / {p.category}
          </small>
          <h1>{p.name}</h1>
          <div className="row">
            {rating(p)} <span>Demo rating · No verified reviews yet</span>
          </div>
          <div className="row">
            <Price p={p} />
            {deal(p)}
          </div>
          <p>{p.description}</p>
          <b>
            {p.stock ? p.stock + " in stock" : "Out of stock"} · Sample
            inventory
          </b>
          <div className="row">
            {p.stock > 0 && <Qty value={n} max={p.stock} change={set} />}
            <Add p={p} n={n} />
            <Like p={p} />
          </div>
          <h3>Product information</h3>
          {[
            ["Brand", p.brand],
            ["Model", p.model],
            ["Type", p.type],
            ["Suggested use", p.use],
          ].map(([k, v]) => (
            <div className="spread rule" key={k}>
              <small>{k}</small>
              {v}
            </div>
          ))}
          <Link href={"/contact?item=" + p.slug} className="textlink">
            Request verified specifications →
          </Link>
        </div>
      </div>
      <section className="blockSection">
        <h2>Related products</h2>
        <Grid
          rows={products
            .filter((x) => x.category === p.category && x.id !== p.id)
            .slice(0, 4)}
        />
      </section>
    </>
  );
}
export function Basket({ page }: { page: string }) {
  const { bag, likes, change } = useBasket();
  if (page === "wishlist")
    return likes.length ? (
      <Grid rows={products.filter((p) => likes.includes(p.id))} />
    ) : (
      <Empty>Your wishlist is empty</Empty>
    );
  const rows = products.filter((p) => bag[p.id]);
  if (!rows.length) return <Empty>Your cart is empty</Empty>;
  const subtotal = rows.reduce((s, p) => s + p.mrp * bag[p.id], 0),
    total = rows.reduce((s, p) => s + p.price * bag[p.id], 0);
  const review = page === "checkout";
  return (
    <div className="split">
      <div className="stack">
        {rows.map((p) => (
          <div key={p.id} className="bagrow panel">
            <Link href={path(p)}>
              <img src={p.image} alt={p.name} />
            </Link>
            <div>
              <h3>{p.name}</h3>
              <p>
                {money(p.price)} × {bag[p.id]}
              </p>
            </div>
            {!review && (
              <>
                <Qty
                  value={bag[p.id]}
                  change={(n) => change(p, n)}
                  max={p.stock}
                />
                <button
                  className="icon"
                  aria-label={"Remove " + p.name}
                  onClick={() => change(p, 0)}
                >
                  <Trash2 size={18} />
                </button>
              </>
            )}
            <b>{money(p.price * bag[p.id])}</b>
          </div>
        ))}
        <Link className="textlink" href={review ? "/cart" : "/shop"}>
          {review ? "Edit cart" : "Continue shopping"} →
        </Link>
      </div>
      <section className="stack panel">
        <h2>Summary</h2>
        <div className="spread">
          Subtotal <b>{money(subtotal)}</b>
        </div>
        <div className="spread">
          Discount <b>−{money(subtotal - total)}</b>
        </div>
        <div className="spread rule">
          Total <b>{money(total)}</b>
        </div>
        {review ? (
          <>
            <p>
              Review only. Online payments are unavailable. No order has been
              placed or stock reserved.
            </p>
            <Link href="/contact?item=cart" className="btn">
              Enquire about these items
            </Link>
          </>
        ) : (
          <Link href="/checkout" className="btn">
            Proceed to checkout
          </Link>
        )}
      </section>
    </div>
  );
}
