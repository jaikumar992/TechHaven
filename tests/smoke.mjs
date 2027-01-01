import assert from "node:assert/strict";
const base = process.env.TEST_ORIGIN || "http://127.0.0.1:3000";
async function check(path, status = 200, opts) {
  const res = await fetch(base + path, opts);
  assert.equal(res.status, status, path);
  return res;
}
const products = await (await check("/api/products")).json();
assert.equal(new Set(products.map((p) => p.slug)).size, 40);
assert.equal((await (await check("/api/categories")).json()).length, 7);
for (const route of [
  "",
  "shop",
  "categories",
  "brands",
  "offers",
  "about",
  "contact",
  "wishlist",
  "cart",
  "checkout",
  "privacy",
  "terms",
  "robots.txt",
  "sitemap.xml",
  "hero.webp",
  "showroom.webp",
])
  await check("/" + route);
for (const p of products) {
  await check("/products/" + p.slug);
  await check(p.image);
}
await check("/products/no-such-model", 404);
for (const endpoint of ["enquiries", "newsletter"])
  await check("/api/" + endpoint, 422, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
console.log("Storefront checks passed");
