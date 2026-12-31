import { products, failure } from "../../../lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    return Response.json(await products());
  } catch {
    return failure();
  }
}
