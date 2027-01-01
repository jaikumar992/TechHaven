"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "../lib/catalog";
import { useBasket } from "./Shell";
export function Contact() {
  const item = useSearchParams().get("item"),
    { bag } = useBasket();
  const [msg, set] = useState("");
  useEffect(() => {
    const list = products
      .filter((p) => (item === "cart" ? bag[p.id] : p.slug === item))
      .map((p) => p.name + (item === "cart" ? " × " + bag[p.id] : ""));
    if (list.length)
      set("Please confirm availability and pricing for " + list.join(", "));
  }, [item, bag]);
  return (
    <Form contact>
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Phone (optional)
        <input name="phone" type="tel" maxLength={22} />
      </label>
      <label>
        Subject
        <input name="subject" maxLength={120} />
      </label>
      <label>
        Message
        <textarea
          name="message"
          required
          minLength={5}
          maxLength={1500}
          rows={5}
          value={msg}
          onChange={(e) => set(e.target.value)}
        />
      </label>
    </Form>
  );
}
export function Form({
  contact,
  children,
}: {
  contact?: boolean;
  children?: React.ReactNode;
}) {
  const [status, set] = useState(""),
    [busy, wait] = useState(false);
  return (
    <form
      className={contact ? "stack panel" : "signup"}
      onSubmit={async (e) => {
        e.preventDefault();
        const f = e.currentTarget;
        wait(true);
        set("");
        try {
          const r = await fetch(
            "/api/" + (contact ? "enquiries" : "newsletter"),
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.fromEntries(new FormData(f))),
            },
          );
          const data = await r.json();
          set(
            !r.ok
              ? data.error
              : data.local
                ? "Saved in local demo memory only."
                : contact
                  ? "Enquiry received."
                  : "You are subscribed.",
          );
          if (r.ok && !contact) f.reset();
        } catch {
          set("Connection error. Please try again.");
        } finally {
          wait(false);
        }
      }}
    >
      {children}
      <div className="inline">
        <input
          aria-label="Email"
          type="email"
          name="email"
          placeholder="Your email address"
          required
          maxLength={254}
        />
        <button className="btn" disabled={busy}>
          {busy ? "Saving…" : contact ? "Send enquiry" : "Subscribe"}
        </button>
      </div>
      <p role="status">{status}</p>
    </form>
  );
}
