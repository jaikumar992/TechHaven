import { products, categories, brands, matches } from "../../../lib/catalog";
import { record } from "../../../lib/db";
type Context = { params: Promise<{ endpoint: string }> };
const error = (error: string, status = 422) =>
  Response.json({ error }, { status });
export async function GET(req: Request, { params }: Context) {
  const { endpoint } = await params;
  switch (endpoint) {
    case "store":
      return Response.json({ products, settings: {}, demo: true });
    case "products":
      return Response.json(products);
    case "categories":
      return Response.json(categories);
    case "brands":
      return Response.json(brands);
    case "search":
      return Response.json(
        products.filter((p) =>
          matches(
            p,
            (new URL(req.url).searchParams.get("q") || "").slice(0, 100),
          ),
        ),
      );
    default:
      return error("Not found", 404);
  }
}
export async function POST(req: Request, { params }: Context) {
  const { endpoint } = await params;
  if (!["enquiries", "newsletter"].includes(endpoint))
    return error("Method unavailable", 405);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return error("Expected JSON", 415);
  if (Number(req.headers.get("content-length")) > 12000)
    return error("Payload too large", 413);
  const b = await req.json().catch(() => null);
  if (!b) return error("Invalid request", 400);
  const field = (key: string) =>
    typeof b[key] === "string" ? String(b[key]).trim() : "";
  const email = field("email").toLowerCase(),
    name = field("name"),
    phone = field("phone"),
    subject = field("subject"),
    message = field("message");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254)
    return error("Enter a valid email.");
  if (
    endpoint === "enquiries" &&
    (name.length < 2 ||
      name.length > 80 ||
      message.length < 5 ||
      message.length > 1500 ||
      subject.length > 120 ||
      phone.length > 22 ||
      (phone && !/^\+?[\d ()-]{8,21}$/.test(phone)) ||
      (phone && phone.replace(/\D/g, "").length < 8))
  )
    return error("Check name, phone, subject and message.");
  try {
    const saved = await record(
      email,
      endpoint === "enquiries"
        ? {
            name,
            message: [subject, phone, message].filter(Boolean).join("\n"),
          }
        : undefined,
    );
    return saved
      ? Response.json(saved, { status: 201 })
      : error(
          "Submissions are unavailable until the showroom connects its database.",
          503,
        );
  } catch {
    return error("Unable to save right now. Please try again later.", 503);
  }
}
