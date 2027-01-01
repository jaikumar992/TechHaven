import Link from "next/link";
import Studio from "../components/Studio";
import { Grid, Trending } from "../components/Products";
import { Categories, Brands, Showroom } from "../components/Store";
import { products, featured } from "../lib/catalog";
export default function Home() {
  return (
    <>
      <Studio />
      <div className="wrap">
        <section className="blockSection reveal">
          <div className="spread">
            <h2>Shop by category</h2>
            <Link href="/shop">All products ↗</Link>
          </div>
          <Categories />
        </section>
        <section className="blockSection reveal">
          <div className="spread">
            <h2>Featured products</h2>
            <Link href="/offers">View deals ↗</Link>
          </div>
          <Grid rows={featured.slice(0, 4).map((id) => products[id - 1])} />
        </section>
        <section className="filmStrip reveal">
          <div>
            <small className="eyebrow">Product film</small>
            <h2>Mobile in motion.</h2>
            <Link href="/shop?category=Smartphones" className="btn">
              Explore phones ↗
            </Link>
          </div>
          <video
            controls
            muted
            playsInline
            loop
            preload="none"
            poster="/hero.webp"
            aria-label="Titanium phone concept film"
          >
            <source src="/film.mp4" type="video/mp4" />
            <source src="/film.webm" type="video/webm" />
          </video>
        </section>
        <section className="blockSection reveal">
          <div className="spread">
            <h2>New arrivals</h2>
            <Link href="/shop?sort=new">See all ↗</Link>
          </div>
          <Grid rows={products.slice(-4).reverse()} />
        </section>
        <Trending />
        <section className="blockSection reveal">
          <h2>Shop by brand</h2>
          <Brands />
        </section>
        <Showroom />
      </div>
    </>
  );
}
