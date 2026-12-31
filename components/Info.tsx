"use client";
import { useShop } from "./state";
import { useState } from "react";
export const policies: Record<string, [string, string]> = {
  about: [
    "About TechHaven",
    "Explore personal audio, smartphones, computers and home entertainment. Compare your favourites and check availability before visiting the showroom.",
  ],
  shipping: [
    "Shipping & delivery",
    "Delivery areas, charges, collection options and schedules await client confirmation. No orders are dispatched from this demo.",
  ],
  returns: [
    "Returns & refunds",
    "Return windows, eligibility and refund timing await showroom approval. Include the model and SKU in product enquiries.",
  ],
  privacy: [
    "Privacy",
    "Enquiries store your name, email and message in the configured database or temporary demo memory until deleted by its operator. Saved products stay in your browser. Use test data only.",
  ],
  terms: [
    "Terms & conditions",
    "Preview only. Photos, specifications, prices and stock are illustrative. Enquiries do not reserve stock or create purchases.",
  ],
};
export const button =
  "inline-flex items-center gap-3 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-700 disabled:opacity-50 cursor-pointer";
export const field =
  "block w-full rounded-xl border border-zinc-300 bg-white p-3 my-2";
export function Visit() {
  const settings = useShop((s) => s.data!.settings);
  return (
    <section className="panel space-y-4">
      <h3>Visit TechHaven</h3>
      {settings.address ? (
        <a
          className="accent"
          href={
            "https://maps.google.com/?q=" + encodeURIComponent(settings.address)
          }
        >
          {settings.address} ↗
        </a>
      ) : (
        <p>Confirm the collection address before visiting.</p>
      )}
      <p>{settings.hours}</p>
      <p>{settings.contact}</p>
      <a className="accent" href="/?page=contact">
        Contact showroom →
      </a>
    </section>
  );
}
export function Contact({ item }: { item?: string }) {
  const [status, set] = useState("");
  return (
    <div className="grid gap-8 md:grid-cols-2 items-start">
      <Visit />
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = e.currentTarget;
          set("Saving…");
          try {
            const res = await fetch("/api/enquiries", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.fromEntries(new FormData(f))),
            });
            const data = await res.json();
            if (!res.ok) {
              set(data.error);
              return;
            }
            set(
              "Enquiry saved" +
                (data.local ? " locally" : "") +
                ". Reference " +
                data.id,
            );
            f.reset();
          } catch {
            set("Unable to confirm. Please check the connection.");
          }
        }}
      >
        <h2 className="text-2xl font-bold">Send an enquiry</h2>
        <p className="my-3">Preview · Use test information only.</p>
        <label>
          Name
          <input
            name="name"
            required
            minLength={2}
            maxLength={80}
            className={field}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            className={field}
          />
        </label>
        <label>
          Message
          <textarea
            name="message"
            className={field}
            rows={5}
            required
            minLength={5}
            maxLength={1500}
            defaultValue={
              item ? "Please share details about " + item + "." : ""
            }
          />
        </label>
        <button className={button} disabled={status === "Saving…"}>
          Submit enquiry
        </button>
        <p className="my-4 break-words" role="status">
          {status}
        </p>
      </form>
    </div>
  );
}
export function FAQ() {
  return (
    <>
      {[
        [
          "How do I compare products?",
          "Select the comparison arrows on up to four products and open Compare.",
        ],
        [
          "Can I reserve an item?",
          "An enquiry does not reserve stock. Confirm availability with the showroom.",
        ],
        [
          "Can I pay online?",
          "Online payments are outside this storefront preview.",
        ],
      ].map(([q, a]) => (
        <details key={q} className="border-b border-zinc-200 py-5">
          <summary className="font-semibold cursor-pointer">{q}</summary>
          <p className="mt-3">{a}</p>
        </details>
      ))}
    </>
  );
}
