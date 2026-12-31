"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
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
import { Hero, Home, Categories, Brands } from "./Home";
import { Details, Grid } from "./Products";
import { Cart, Account } from "./Commerce";
import { FAQ, policies, Contact } from "./Info";
import { Scroll } from "./Scroll";
const Admin = dynamic(() => import("./Admin"));
const nav = [
  "home",
  "shop",
  "categories",
  "new",
  "offers",
  "compare",
  "contact",
];
function Logo() {
  return (
    <Link className="logo" href="/">
      <svg width="33" height="30" viewBox="0 0 34 30" fill="currentColor">
        <path d="M1 2h32l-4 7H18L7 28H0L11 9H1zM22 12h7l-9 16h-7z" />
      </svg>
      TechHaven
    </Link>
  );
}
function Navigation({ page }: { page: string }) {
  const { cart, show, data } = useShop();
  const [dark, set] = useState(false),
    [shrink, small] = useState(false);
  useEffect(() => {
    set(document.documentElement.dataset.theme === "dark");
    const f = () => small(scrollY > 28);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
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
              onClick={(e) => {
                if (k === "categories") {
                  e.preventDefault();
                  show("categories");
                }
              }}
              href={route(k)}
            >
              {paths[k] || "Home"}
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
          <Link aria-label="Wishlist" href={route("saved")} className="desktop">
            <Heart />
          </Link>
          <Link
            aria-label="Account"
            href={route("account")}
            className="desktop"
          >
            <UserRound />
          </Link>
          <Button
            variant="icon"
            aria-label="Toggle theme"
            onClick={() => {
              const theme = dark ? "light" : "dark";
              document.documentElement.dataset.theme = theme;
              localStorage.theme = theme;
              set(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Button
            variant="icon"
            aria-label="Bag"
            className="relative"
            onClick={() => show("cart")}
          >
            <ShoppingBag />
            {count > 0 && (
              <motion.small
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                key={count}
              >
                {count}
              </motion.small>
            )}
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
                {drawer === "menu" &&
                  [...nav, "saved", "account", "brands", "admin"].map((k) => (
                    <Link
                      className="block text-xl py-2"
                      key={k}
                      onClick={() => show("")}
                      href={route(k)}
                    >
                      {paths[k] || "Home"}
                    </Link>
                  ))}
                {wide && <Categories compact />}
                {drawer === "search" && (
                  <>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        show("");
                        router.push(route("shop", { q }));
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
                      href={route("shop", { q })}
                      onClick={() => show("")}
                    >
                      See results →
                    </Link>
                  </>
                )}
                {drawer === "cart" && <Cart />}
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
  const { data, saved, compare, show } = useShop();
  const all = data!.products;
  const sku = params.get("sku") || undefined;
  if (page === "admin") return <Admin />;
  if (page === "account") return <Account />;
  if (page === "categories") return <Categories />;
  if (page === "brands") return <Brands />;
  if (page === "faq") return <FAQ />;
  if (page === "contact") return <Contact item={sku} />;
  if (page === "cart" || page === "checkout")
    return (
      <Cart
        checkout={page === "checkout"}
        sku={page === "checkout" ? sku : undefined}
      />
    );
  if (Object.hasOwn(policies, page))
    return <p className="panel">{policies[page][1]}</p>;
  if (page === "product") {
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
      (page !== "saved" || saved.includes(p.sku)) &&
      (page !== "compare" || compare.includes(p.sku)) &&
      (page !== "offers" || p.price < p.mrp) &&
      (!params.get("max") || p.price <= Number(params.get("max"))) &&
      (!params.get("brand") || params.get("brand") === p.brand) &&
      (!params.get("category") || params.get("category") === p.category) &&
      [title(p), p.sku, p.category, p.description]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  if (page === "new") rows.reverse();
  if (sort === "asc") rows.sort((a, b) => a.price - b.price);
  if (sort === "desc") rows.sort((a, b) => b.price - a.price);
  if (sort === "stock") rows.sort((a, b) => b.stock - a.stock);
  return (
    <>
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
      {page === "compare" && !rows.length && (
        <p className="mb-4">
          Use the two arrows on a product to compare up to four items.
        </p>
      )}
      <Grid rows={rows} compare={page === "compare"} />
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
  const { data, failed, refresh, show, toast } = useShop();
  useEffect(() => {
    useShop.persist.rehydrate();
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
      {data ? <Scroll page={page} /> : <div className="progress" />}
      <motion.main
        key={params.toString()}
        initial={page === "home" ? false : { opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {page === "home" ? (
          <Home featured={featured} />
        ) : (
          <div className="wrap inner">
            {label && <h1>{label}</h1>}
            <Content page={page} />
          </div>
        )}
      </motion.main>
      <footer>
        <div className="wrap">
          <Logo />
          <div className="flex flex-wrap gap-5 my-6">
            {[
              "about",
              "contact",
              "faq",
              "shipping",
              "returns",
              "privacy",
              "terms",
              "admin",
            ].map((k) => (
              <Link href={route(k)} key={k}>
                {paths[k]}
              </Link>
            ))}
          </div>
          <small>
            TechHaven ·{" "}
            {data?.demo
              ? "Preview catalog, pricing and stock · Data resets on server restart"
              : "Showroom collection"}
          </small>
        </div>
      </footer>
      {data && <Overlay />}
      <div role="status" className={toast ? "toast" : ""}>
        {toast}
      </div>
    </MotionConfig>
  );
}
