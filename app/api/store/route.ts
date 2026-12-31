import { demo, query, products, failure } from "../../../lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const settings = demo
      ? []
      : await query(
          "SELECT id,value FROM settings WHERE id IN ('address','hours','contact','notice')",
        );
    return Response.json({
      demo,
      products: await products(),
      settings: Object.fromEntries(settings.map((r) => [r.id, r.value])),
    });
  } catch {
    return failure();
  }
}
