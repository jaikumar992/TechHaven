import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  categories,
  brands,
  filtered,
  shopConfig as s,
  descriptions,
  nav,
} from "../lib/catalog";
import { Logo } from "./Shell";
import { Form } from "./Forms";
export function Categories() {
  return (
    <div className="cats">
      {categories.map((x, i) => (
        <Link key={x} href={filtered("category", x)}>
          <img
            src={
              i === 7
                ? "/model5.webp"
                : "/devices/" + [1, 9, 17, 23, 28, 32, 39, 41][i] + ".webp"
            }
            loading="lazy"
            alt=""
          />
          <div className="spread">
            {x}
            <ArrowUpRight size={16} />
          </div>
          <small>{descriptions[i]}</small>
        </Link>
      ))}
    </div>
  );
}
export function Brands() {
  return (
    <div className="brands">
      {brands.map((x) => (
        <Link key={x} href={filtered("brand", x)}>
          {x}
        </Link>
      ))}
    </div>
  );
}
export function Showroom() {
  return (
    <section className="split panel room">
      <div className="stack">
        <small className="eyebrow">TechHaven showroom</small>
        <h2>EXPERIENCE TECHNOLOGY IN PERSON.</h2>
        <p>
          {s.address ||
            "Ask for the showroom location and available visiting times before planning your visit."}
        </p>
        {s.hours}
        {s.phone && <a href={"tel:" + s.phone}>{s.phone}</a>}
        <div className="row">
          {s.address && (
            <a
              className="btn"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(s.address)
              }
            >
              Get directions
            </a>
          )}
          <Link href="/contact" className="btn secondary">
            Contact us
          </Link>
        </div>
      </div>
      <figure>
        <img
          src="/showroom.webp"
          loading="lazy"
          alt="Illustration of an electronics showroom"
        />
        <figcaption>Showroom concept</figcaption>
      </figure>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="spread news">
          <div>
            <h2>Stay in the loop</h2>
            <p>Sign up for new releases and showroom offers.</p>
          </div>
          <Form />
        </div>
        <div className="foot">
          <div>
            <Logo />
            <p>Electronics for work, play and everything in between.</p>
            <small>
              Demo catalog · Illustrative images, pricing, stock and ratings.
            </small>
          </div>
          <div>
            <b>Quick links</b>
            {Object.entries(nav).map(([k, v]) => (
              <Link key={k} href={k}>
                {v}
              </Link>
            ))}
          </div>
          <div>
            <b>Categories</b>
            {categories.map((x) => (
              <Link key={x} href={filtered("category", x)}>
                {x}
              </Link>
            ))}
          </div>
          <div>
            <b>Customer support</b>
            <Link href="/contact">Contact showroom</Link>
            {s.phone}
            {s.address}
            {s.hours}
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms & conditions</Link>
            {Object.entries(s.social).map(
              ([k, v]) =>
                v?.startsWith("https://") && (
                  <a key={k} href={v}>
                    {k}
                  </a>
                ),
            )}
          </div>
        </div>
        <small>© 2027 TechHaven</small>
      </div>
    </footer>
  );
}
