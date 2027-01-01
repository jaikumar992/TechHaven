import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Shop, Basket } from "../../components/Products";
import { Categories, Brands, Showroom } from "../../components/Store";
import { Contact } from "../../components/Forms";
const pages: Record<string, string> = {
  shop: "Shop all products",
  offers: "Offers",
  categories: "Categories",
  brands: "Brands",
  about: "About TechHaven",
  contact: "Contact us",
  wishlist: "Wishlist",
  cart: "Shopping cart",
  checkout: "Checkout review",
  privacy: "Privacy policy",
  terms: "Terms & conditions",
};
type P = { params: Promise<{ section: string }> };
export const generateStaticParams = () =>
  Object.keys(pages).map((section) => ({ section }));
export const dynamicParams = false;
export async function generateMetadata({ params }: P) {
  return { title: pages[(await params).section] };
}
export default async function Section({ params }: P) {
  const { section: s } = await params;
  if (!Object.hasOwn(pages, s)) notFound();
  return (
    <div className="wrap page">
      <h1>{pages[s]}</h1>
      <Suspense fallback={<p>Loading…</p>}>
        {["shop", "offers"].includes(s) ? (
          <>
            <p>
              Sample catalog · Confirm prices, ratings and availability with the
              showroom.
            </p>
            <Shop offers={s === "offers"} />
          </>
        ) : s === "categories" ? (
          <Categories />
        ) : s === "brands" ? (
          <Brands />
        ) : s === "about" ? (
          <>
            <p>
              TechHaven connects online product discovery with an in-person
              electronics showroom. Explore eight collections, save your
              favourites and send a shortlist to the team for advice.
            </p>
            <Showroom />
          </>
        ) : s === "contact" ? (
          <div className="split">
            <div>
              <h2>Talk to the showroom</h2>
              <p>
                Ask about a model, book a visit or check availability. Please
                leave payment details out of your message.
              </p>
            </div>
            <Contact />
          </div>
        ) : s === "privacy" ? (
          <p>
            Your cart and wishlist stay in this browser until you remove them or
            clear site data. When connected, our database stores the contact
            details and message you submit for showroom support or your email
            for newsletter updates. Contact the showroom to ask for removal.
          </p>
        ) : s === "terms" ? (
          <p>
            This preview uses sample pricing, availability, ratings and
            illustrative images. Confirm specifications and warranty directly
            with the showroom. Reviewing a cart does not reserve items, create
            an order or collect payment.
          </p>
        ) : (
          <Basket page={s} />
        )}
      </Suspense>
    </div>
  );
}
