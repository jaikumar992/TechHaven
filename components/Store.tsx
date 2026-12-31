"use client";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  UserRound,
  Moon,
  Sun,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { paths, route, title, product } from "../lib/shared";
import { useShop } from "./state";
import { Button } from "./ui/button";
import { Home, Categories, Brands, Showcase } from "./Home";
import { Details, Grid } from "./Products";
import { Contact } from "./Info";
import { Scroll } from "./Scroll";
const nav = Object.keys(paths);
function Logo() {
  return (
    <Link className="logo" href="/">
      TECH<span>HAVEN</span>
    </Link>
  );
}
function Navigation({ page }: { page: string }) {
  const { show, data } = useShop();
  const [dark, set] = useState(true),
    [shrink, small] = useState(false);
  useEffect(() => {
    set(document.documentElement.dataset.theme === "dark");
    const f = () => small(scrollY > 28);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={(shrink ? "mini " : "") + (page === "home" ? "" : "solid")}
    >
      <div className="bar wrap">
        <Button
          variant="icon"
          className="mobile"
          aria-label="Menu"
          onClick={() => show("menu")}
        >
          <Menu />
        </Button>
        <Logo />
        <nav>
          {nav.map((k) => (
            <Link
              key={k}
              aria-current={page === k ? "page" : undefined}
              href={route(k)}
            >
              {(
                {
                  shop: "Catalog",
                  contact: "Showroom",
                  discover: "Discover",
                } as Record<string, string>
              )[k] || paths[k]}
              {page === k && <motion.i layoutId="active" />}
            </Link>
          ))}
        </nav>
        <div className="utilities">
          <Button
            variant="icon"
            aria-label="Search"
            onClick={() => show("search")}
          >
            <Search />
          </Button>
          <Button
            variant="icon"
            aria-label="Toggle theme"
            onClick={() => {
              const theme = dark ? "light" : "dark";
              document.documentElement.dataset.theme = theme;
              localStorage.emeraldTheme = theme;
              set(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
        </div>
      </div>
      {data?.settings.notice && !shrink && (
        <div className="text-xs text-center">{data.settings.notice}</div>
      )}
    </header>
  );
}
function Overlay() {
  const { drawer, show, data } = useShop();
  const router = useRouter(),
    params = useSearchParams();
  const [q, set] = useState("");
  const p = data!.products.find((x) => x.sku === drawer);
  const wide = drawer === "categories";
  return (
    <Dialog.Root
      open={!!drawer}
      onOpenChange={(v) => {
        if (!v) show("");
      }}
    >
      <AnimatePresence>
        {drawer && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 bg-black/35 z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content forceMount asChild aria-describedby={undefined}>
              <motion.div
                data-lenis-prevent
                className={"drawer " + (wide ? "mega" : "")}
                initial={wide ? { y: "-100%" } : { x: "100%" }}
                animate={{ x: 0, y: 0 }}
                exit={wide ? { y: "-100%" } : { x: "100%" }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <Dialog.Title className="capitalize">
                    {p ? "Quick view" : drawer}
                  </Dialog.Title>
                  <Dialog.Close aria-label="Close">
                    <X />
                  </Dialog.Close>
                </div>
                {drawer === "collection" && <Showcase />}
                {drawer === "menu" &&
                  nav.map((k) => (
                    <Link
                      className="block text-xl py-2"
                      key={k}
                      onClick={() => show("")}
                      href={route(k)}
                    >
                      {(
                        {
                          shop: "Catalog",
                          contact: "Showroom",
                          discover: "Discover",
                        } as Record<string, string>
                      )[k] || paths[k]}
                    </Link>
                  ))}
                {wide && <Categories compact />}
                {drawer === "search" && (
                  <>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        show("");
                        router.push(route("discover", { q }));
                      }}
                    >
                      <input
                        autoFocus
                        value={q}
                        onChange={(e) => set(e.target.value)}
                        placeholder="Search products and brands"
                        aria-label="Search products"
                      />
                    </form>
                    {data!.products
                      .filter((x) =>
                        (title(x) + x.category + x.sku)
                          .toLowerCase()
                          .includes(q.toLowerCase()),
                      )
                      .slice(0, 6)
                      .map((x) => (
                        <Link
                          className="lineItem"
                          key={x.sku}
                          href={product(x)}
                          onClick={() => show("")}
                        >
                          <img src={"/" + x.image} alt="" />
                          {title(x)}
                        </Link>
                      ))}
                    <Link
                      className="accent"
                      href={route("discover", { q })}
                      onClick={() => show("")}
                    >
                      See results →
                    </Link>
                  </>
                )}

                {drawer === "filters" && (
                  <form
                    className="space-y-5"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const x = new URLSearchParams(params.toString());
                      new FormData(e.currentTarget).forEach((v, k) =>
                        x.set(k, String(v)),
                      );
                      router.push("/?" + x);
                      show("");
                    }}
                  >
                    {(["category", "brand"] as const).map((k) => (
                      <label key={k} className="block capitalize">
                        {k}
                        <select name={k} defaultValue={params.get(k) || ""}>
                          <option value="">All</option>
                          {[...new Set(data!.products.map((p) => p[k]))].map(
                            (x) => (
                              <option key={x}>{x}</option>
                            ),
                          )}
                        </select>
                      </label>
                    ))}
                    <label className="block">
                      Max price
                      <input
                        type="number"
                        name="max"
                        min="1"
                        defaultValue={params.get("max") || ""}
                      />
                    </label>
                    <Button>Apply filters</Button>
                  </form>
                )}
                {p && <Details quick p={p} />}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
function Content({ page }: { page: string }) {
  const params = useSearchParams(),
    router = useRouter();
  const { data, show } = useShop();
  const all = data!.products;
  const sku = params.get("sku") || undefined;
  if (page === "categories") return <Categories />;
  if (page === "brands") return <Brands />;
  if (page === "contact") return <Contact item={sku} />;
  if (page === "discover" && sku) {
    const p = all.find((x) => x.sku === sku);
    return p ? (
      <>
        <Details p={p} />
        {!data!.demo && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Product",
                name: title(p),
                sku: p.sku,
                description: p.description,
                offers: {
                  "@type": "Offer",
                  price: p.price,
                  priceCurrency: "INR",
                  availability: p.stock
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                },
              }).replaceAll("<", "\\u003c"),
            }}
          />
        )}
      </>
    ) : (
      <p>Product unavailable.</p>
    );
  }
  const q = params.get("q")?.toLowerCase().trim() || "",
    sort = params.get("sort");
  const rows = all.filter(
    (p) =>
      (page !== "offers" || p.price < p.mrp) &&
      (!params.get("max") || p.price <= Number(params.get("max"))) &&
      (!params.get("brand") || params.get("brand") === p.brand) &&
      (!params.get("category") || params.get("category") === p.category) &&
      [title(p), p.sku, p.category, p.description, p.a, p.b]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );

  if (sort === "asc") rows.sort((a, b) => a.price - b.price);
  if (sort === "desc") rows.sort((a, b) => b.price - a.price);
  if (sort === "stock") rows.sort((a, b) => b.stock - a.stock);
  return (
    <>
      {page === "discover" && (
        <form className="mb-6 flex gap-2" action="/">
          <input type="hidden" name="page" value="discover" />
          <input
            name="q"
            defaultValue={params.get("q") || ""}
            placeholder="Search products, brands or specifications"
            aria-label="Search catalog"
          />
          <Button>Search</Button>
        </form>
      )}
      <div className="flex flex-wrap gap-3 items-center mb-6">
        <Button variant="outline" onClick={() => show("filters")}>
          <SlidersHorizontal size={16} /> Filters
        </Button>
        <select
          aria-label="Sort"
          style={{ width: "auto" }}
          value={sort || ""}
          onChange={(e) => {
            const x = new URLSearchParams(params.toString());
            x.set("sort", e.target.value);
            router.replace("/?" + x, { scroll: false });
          }}
        >
          <option value="">Featured</option>
          <option value="asc">Price ↑</option>
          <option value="desc">Price ↓</option>
          <option value="stock">Stock</option>
        </select>
        <Link href={route(page)}>Reset</Link>
        <small className="ml-auto">
          {rows.length} products {q && " · " + q}
        </small>
      </div>
      <Grid rows={rows} />
    </>
  );
}
export default function Store({
  featured,
}: {
  featured?: import("../lib/catalog").Product;
}) {
  const params = useSearchParams();
  const page = params.get("page") || "home";
  const { data, failed, refresh, show } = useShop();
  useEffect(() => {
    refresh();
  }, [refresh]);
  useEffect(() => {
    show("");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, params, show]);
  if (failed)
    return (
      <div className="panel m-10">
        Unable to load the store. <Button onClick={refresh}>Try again</Button>
      </div>
    );
  if (!data && !(page === "home" && featured))
    return (
      <div className="wrap py-16">
        <Logo />
        <div className="panel h-[65vh] mt-10 animate-pulse" />
      </div>
    );
  const label = Object.hasOwn(paths, page) ? paths[page] : "";
  return (
    <MotionConfig reducedMotion="user">
      <Navigation page={page} />
      {data ? (
        <Scroll key={params.toString()} page={page} />
      ) : (
        <div className="progress" />
      )}
      <motion.main
        key={params.toString()}
        initial={page === "home" ? false : { opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {page === "home" ? (
          <Home featured={featured} />
        ) : (
          <div className="wrap inner" data-view={page}>
            {label && (
              <div className="pageBanner">
                <img
                  alt=""
                  src={
                    "/emerald/" +
                    ((
                      {
                        shop: 6,
                        categories: 9,
                        contact: 7,
                        brands: 2,
                        discover: 5,
                        offers: 1,
                      } as Record<string, number>
                    )[page] || 6) +
                    ".webp"
                  }
                />
                <h1>{label}</h1>
              </div>
            )}
            <Content page={page} />
          </div>
        )}
      </motion.main>
      <footer>
        <div className="wrap">
          <Logo />
          <div className="flex flex-wrap gap-5 my-6">
            {nav.map((k) => (
              <Link href={route(k)} key={k}>
                {paths[k]}
              </Link>
            ))}
          </div>
          <small>
            TechHaven ·{" "}
            {data?.demo
              ? "Sample products, pricing and availability"
              : "Electronics showroom"}
          </small>
        </div>
      </footer>
      {data && <Overlay />}
    </MotionConfig>
  );
}
