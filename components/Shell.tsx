"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Heart,
  ShoppingBag,
  Search,
  X,
  Menu,
  ArrowUpRight,
} from "lucide-react";
import {
  products,
  type Product,
  nav,
  path,
  filtered,
  matches,
  money,
  shopConfig,
} from "../lib/catalog";
type Bag = Record<number, number>;
type Basket = {
  bag: Bag;
  likes: number[];
  favorite: (id: number) => void;
  change: (p: Product, n: number) => void;
  notify: (s: string) => void;
};
const context = createContext<Basket>(null!);
export const useBasket = () => useContext(context);
export function Logo() {
  return (
    <Link className="logo" href="/">
      <svg viewBox="0 0 36 34" width="34" aria-hidden>
        <path fill="#a4ddcc" d="M0 3H35L31 10H20L9 31H1L12 10H0Z" />
        <path fill="#e5f2f3" d="M23 13H31L22 31H14Z" />
      </svg>
      TechHaven
    </Link>
  );
}
function Header() {
  const here = usePathname();
  const { likes, bag } = useBasket();
  const [dialog, set] = useState(""),
    [q, query] = useState(""),
    [sticky, scroll] = useState(false);
  const found = products.filter((p) => matches(p, q)).slice(0, 6);
  useEffect(() => {
    const toggle = () => scroll(window.scrollY > 35);
    toggle();
    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);
  useEffect(() => {
    set("");
    query("");
  }, [here]);
  const links = Object.entries(nav).map(([href, label]) => (
    <Link
      key={href}
      aria-current={here === href ? "page" : undefined}
      onClick={() => set("")}
      href={href}
    >
      {label}
    </Link>
  ));
  return (
    <>
      <div className="notice">
        <span>{shopConfig.announcement}</span>
      </div>
      <header className={sticky ? "solid" : ""}>
        <div className="wrap bar">
          <button
            className="menu icon"
            aria-label="Open menu"
            onClick={() => set("Menu")}
          >
            <Menu />
          </button>
          <Logo />
          <nav>{links}</nav>
          <div className="utils">
            <button
              className="icon"
              aria-label="Search"
              onClick={() => set("Search")}
            >
              <Search />
            </button>
            <button className="headerSearch" onClick={() => set("Search")}>
              <Search size={17} />
              Search products
            </button>
            <Link
              className="icon"
              aria-label={"Wishlist " + likes.length}
              href="/wishlist"
            >
              <Heart />
              {likes.length > 0 && <sup>{likes.length}</sup>}
            </Link>
            <Link className="icon" aria-label="Cart" href="/cart">
              <ShoppingBag />
              <sup>{Object.values(bag).reduce((n, v) => n + v, 0)}</sup>
            </Link>
          </div>
        </div>
      </header>
      <Dialog.Root
        open={!!dialog}
        onOpenChange={(v) => {
          if (!v) set("");
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="veil" />
          <Dialog.Content
            data-lenis-prevent
            className="drawer"
            aria-describedby={undefined}
          >
            <div className="spread">
              <Dialog.Title>{dialog}</Dialog.Title>
              <Dialog.Close aria-label="Close" className="icon">
                <X />
              </Dialog.Close>
            </div>
            {dialog === "Menu" ? (
              <div className="mobilelinks">{links}</div>
            ) : (
              <>
                <form className="inline" action="/shop">
                  <input
                    autoFocus
                    name="q"
                    type="search"
                    placeholder="Search products, categories, brands"
                    aria-label="Search catalog"
                    value={q}
                    onChange={(e) => query(e.target.value)}
                  />
                  <button aria-label="Show results" className="btn">
                    <Search size={18} />
                  </button>
                </form>
                <div className="spread">
                  <small>{q ? "Matches" : "Suggestions"}</small>
                  {q && <button onClick={() => query("")}>Clear</button>}
                </div>
                {found.map((p) => (
                  <Link
                    key={p.id}
                    className="suggest"
                    href={path(p)}
                    onClick={() => set("")}
                  >
                    <img src={p.image} alt="" />
                    <span>
                      {p.name}
                      <small>{money(p.price)}</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
                {!found.length && (
                  <p>No products found. Try a different name or brand.</p>
                )}
                <Link
                  className="textlink"
                  href={filtered("q", q)}
                  onClick={() => set("")}
                >
                  Browse all results →
                </Link>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
function Effects() {
  const here = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false,
      cleanup = () => {};
    const io = new IntersectionObserver((list) =>
      list.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("entered");
          io.unobserve(e.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    Promise.all([
      import("lenis"),
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      const lenis = new Lenis({
        autoRaf: false,
        anchors: true,
        lerp: 0.14,
        syncTouch: false,
        prevent: (n) => n.hasAttribute("data-lenis-prevent"),
      });
      gsap.registerPlugin(ScrollTrigger);
      const tick = (n: number) => lenis.raf(n * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      const ctx = gsap.context(() => {
        if (document.querySelector(".scene"))
          gsap.to(".scene", {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".launch",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
      });
      cleanup = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => {
      io.disconnect();
      disposed = true;
      cleanup();
    };
  }, [here]);
  return null;
}
export function Shell({ children }: { children: ReactNode }) {
  const [bag, cart] = useState<Bag>({}),
    [likes, list] = useState<number[]>([]),
    [ready, init] = useState(false),
    [toast, notify] = useState("");
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("techhaven:v3") || "{}");
      const valid: Bag = {};
      for (const p of products)
        if (p.stock && Number.isInteger(s.bag?.[p.id]) && s.bag[p.id] > 0)
          valid[p.id] = Math.min(s.bag[p.id], p.stock);
      cart(valid);
      list(products.filter((p) => s.likes?.includes(p.id)).map((p) => p.id));
    } catch {}
    init(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("techhaven:v3", JSON.stringify({ bag, likes }));
      } catch {
        notify("Browser storage unavailable. Changes apply to this tab only.");
      }
  }, [bag, likes, ready]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => notify(""), 2400);
      return () => clearTimeout(t);
    }
  }, [toast]);
  function favorite(id: number) {
    list((old) =>
      old.includes(id) ? old.filter((v) => v !== id) : [...old, id],
    );
    notify(likes.includes(id) ? "Removed from wishlist" : "Saved to wishlist");
  }
  function change(p: Product, n: number) {
    cart((old) => {
      const next = { ...old };
      if (n < 1) delete next[p.id];
      else next[p.id] = Math.min(n, p.stock);
      return next;
    });
  }
  return (
    <context.Provider value={{ bag, likes, change, favorite, notify }}>
      <Header />
      <Effects />
      {children}
      <div role="status" className={toast ? "toast" : ""}>
        {toast}
      </div>
    </context.Provider>
  );
}
