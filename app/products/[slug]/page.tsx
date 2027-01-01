import { notFound } from "next/navigation";
import { products } from "../../../lib/catalog";
import { Detail } from "../../../components/Products";
import { site } from "../../../lib/site";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  products.map(({ slug }) => ({ slug }));
export const dynamicParams = false;
function find(slug: string) {
  return products.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: P) {
  const p = find((await params).slug);
  return {
    title: p.name,
    description: p.description,
    openGraph: { images: [p.image] },
  };
}
export default async function Page({ params }: P) {
  const p = find((await params).slug);
  return (
    <div className="wrap page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            model: p.model,
            brand: { "@type": "Brand", name: p.brand },
            image: new URL(p.image, site).href,
            description: p.description,
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Detail key={p.id} p={p} />
    </div>
  );
}
