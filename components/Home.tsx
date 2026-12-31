"use client";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useShop } from "./state";
import { Grid } from "./Products";
import { route, title, money, product } from "../lib/shared";
import { Visit } from "./Info";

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
  const rows = useShop((s) => s.data!.products);
  return (
    <div className="brands">
      {[...new Set(rows.map((p) => p.brand))].map((brand) => {
        const products = rows.filter((p) => p.brand === brand);
        return (
          <Link key={brand} href={route("shop", { brand })}>
            <img alt="" src={"/" + products[0].image} />
            <div>
              {brand}
              <small>
                {products.length}{" "}
                {products.length === 1 ? "product" : "products"}
              </small>
            </div>
            <ArrowUpRight />
          </Link>
        );
      })}
    </div>
  );
}
export function Home({
  featured,
}: {
  featured?: import("../lib/catalog").Product;
}) {
  const { data } = useShop();
  const rows = data?.products ?? [],
    p = rows.find((x) => x.sku === "TH-101") || rows[0] || featured;
  if (!p) return <p>Catalog is empty.</p>;
  const hero = p.sku === "TH-101" ? "/studio.webp" : "/" + p.image;
  const frames = [title(p), p.a, p.b, p.description, money(p.price)];
  const deals = rows.filter((x) => x.mrp > x.price);
  return (
    <>
      <Hero />
      {data && (
        <>
          <div className="wrap" id="discover">
            <Heading page="categories">Shop by category</Heading>
            <Categories />
            <Heading page="shop">Product highlights</Heading>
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
                      <Link className="btn primary mt-4" href={product(p)}>
                        View details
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
            <Heading page="discover">Explore the catalog</Heading>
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
            <Heading page="shop">Featured products</Heading>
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
            <Heading page="brands">Shop by brand</Heading>
            <Brands />
            <div className="section">
              <Visit />
            </div>
          </div>
        </>
      )}
    </>
  );
}

const campaigns = [
  {
    name: "quiet",
    line: "Find your",
    end: "quiet.",
    description: "Noise cancelling headphones for a more focused everyday.",
    q: "headphones",
    alt: "Sage headphones floating above a stone plinth",
  },
  {
    name: "capture",
    line: "Capture",
    end: "more.",
    description: "Powerful cameras for every adventure.",
    q: "Cameras",
    alt: "Camera on a rock against a mountain landscape",
  },
  {
    name: "space",
    line: "Fill",
    end: "your space.",
    description: "Immersive sound for life at home.",
    q: "speaker",
    alt: "Woven green speaker in a sunlit room",
  },
];
export function Hero() {
  return (
    <section className="sageGrid" aria-label="Featured collections">
      {campaigns.map(({ name, line, end, description, q, alt }, i) => {
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <Link
            key={name}
            href={route("shop", { q })}
            className={"campaign " + name}
            aria-label={"Explore " + q.toLowerCase()}
          >
            <img
              className="campaignPhoto"
              fetchPriority={i === 0 ? "high" : "auto"}
              src={"/sage-" + name + ".webp"}
              alt={alt}
            />
            <div className="campaignCopy">
              <Heading>
                {line}
                <br />
                {end}
              </Heading>
              <p>{description}</p>
              <span>Explore catalog</span>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
