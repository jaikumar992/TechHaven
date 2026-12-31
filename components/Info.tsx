"use client";
import { useShop } from "./state";
import { useState } from "react";
export const button = "btn primary disabled:opacity-50";
export const field = "block w-full my-2";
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
        <p>Ask us for the address and opening hours before your visit.</p>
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
        className="panel"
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
