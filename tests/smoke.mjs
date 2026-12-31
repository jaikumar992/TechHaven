// Run only against an isolated local demo server.
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3000/api/";
const post = (endpoint, body) => fetch(base + endpoint, {
  method:"POST", headers:{"Content-Type":"application/json"},body:JSON.stringify(body)
});
const state = await (await fetch(base+'store')).json();
assert.equal(state.demo,true,"This test only runs on demo data.");
assert.deepEqual(Object.keys(state).sort(),["demo","products","settings"]);
const products = await (await fetch(base+'products')).json();
assert.equal(products.length,50);
assert.equal(new Set(products.map(p=>p.sku)).size,50);
assert.equal((await post("store",{op:"settings",notice:"test"})).status,405);
assert.equal((await post("store",{op:"order",cart:{},phone:""})).status,405);
assert.equal((await post("enquiries",{})).status,422);
assert.equal((await post("enquiries",{name:"Test",email:"demo@example.com",message:"Stock check"})).status,201);
console.log("Local catalog, guest access and enquiry tests passed.");
