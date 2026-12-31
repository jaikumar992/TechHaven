import { save, failure } from "../../../lib/db";
export async function POST(req: Request) {
  const error = (error: string, status = 422) =>
    Response.json({ error }, { status });
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return error("Use JSON", 415);
  if (Number(req.headers.get("content-length")) > 12000)
    return error("Request too large", 413);
  const body = await req.json().catch(() => null);
  if (!body) return error("Invalid JSON", 400);
  const [name, email, message] = ["name", "email", "message"].map((k) =>
    typeof body[k] === "string" ? String(body[k]).trim() : "",
  );
  if (
    name.length < 2 ||
    name.length > 80 ||
    email.length > 254 ||
    !/^\S+@[^@\s]+\.\S+$/.test(email) ||
    message.length < 5 ||
    message.length > 1500
  )
    return error("Check name, email and message (5–1500 characters).");
  try {
    const result = await save(name, email, message);
    return result
      ? Response.json(result, { status: 201 })
      : error(
          "Enquiries are disabled until the showroom connects PostgreSQL.",
          503,
        );
  } catch {
    return failure();
  }
}
