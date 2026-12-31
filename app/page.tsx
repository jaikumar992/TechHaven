import Store from "../components/Store";
import { products } from "../lib/db";
export const dynamic = "force-dynamic";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const rows = !page ? await products().catch(() => []) : [];
  const p = rows.find(x=>x.sku==="TH-101") ?? rows[0];
  return <Store featured={p ? {...p} : undefined} />;
}
