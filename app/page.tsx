import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Headphones,
  Lock,
  MessagesSquare,
  ShoppingBag,
} from "lucide-react";
import { featured, products, shopConfig } from "../lib/catalog";
import { Grid, Trending } from "../components/Products";
import { Categories, Showroom, Brands } from "../components/Store";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap stage">
          <div className="scene">
            <img
              src="/hero.webp"
              alt="Graphite wireless headphones"
              fetchPriority="high"
            />
          </div>
          <div className="intro">
            <div className="eyebrow">2027 Collection</div>
            <h1>
              THE FUTURE
              <br />
              OF TECHNOLOGY
              <br />
              <em>IS HERE.</em>
            </h1>
            <p>
              Discover the next generation of technology, designed to elevate
              the way you live, work and play.
            </p>
            <div className="row">
              <Link className="btn" href="/shop">
                Explore Products <ArrowRight size={18} />
              </Link>
              <a className="btn secondary" href="#categories">
                Discover More
              </a>
            </div>
          </div>
          <a className="scrollhint" href="#categories">
            <ArrowDown size={15} /> Scroll to explore
          </a>
        </div>
      </section>
      <div className="wrap">
        <section className="blockSection reveal" id="categories">
          <h2>Shop by category</h2>
          <Categories />
        </section>
        <section className="blockSection reveal">
          <div className="spread">
            <h2>Featured products</h2>
            <Link href="/shop">View all →</Link>
          </div>
          <Grid rows={featured.map((i) => products[i - 1])} />
        </section>
        <section className="promo panel reveal">
          <h2>{shopConfig.promo}</h2>
          <p>Experience innovation without limits.</p>
          <Link className="btn" href="/shop?sort=new">
            Explore Latest Collection <ArrowRight size={17} />
          </Link>
        </section>
        <Trending />
        <section className="blockSection reveal">
          <h2>Why choose TechHaven</h2>
          <div className="perks">
            {[ShieldCheck, MessagesSquare, Lock, Headphones, ShoppingBag].map(
              (Icon, i) => (
                <div key={i}>
                  <Icon />
                  <b>
                    {
                      [
                        "100% genuine products",
                        "Expert assistance",
                        "Secure payments",
                        "Premium customer support",
                        "Easy shopping experience",
                      ][i]
                    }
                  </b>
                  <small>
                    {
                      [
                        "Ask for proof of origin and warranty.",
                        "Request help comparing models.",
                        "Online payments are currently disabled.",
                        "Contact the showroom about your selection.",
                        "Save a shortlist on this device.",
                      ][i]
                    }
                  </small>
                </div>
              ),
            )}
          </div>
        </section>
        <section className="blockSection reveal">
          <h2>Shop by brand</h2>
          <Brands />
        </section>
        <Showroom />
      </div>
    </>
  );
}
