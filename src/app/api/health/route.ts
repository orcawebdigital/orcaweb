import { database, initDatabase } from "@/lib/db";
export async function GET() {
  try {
    await initDatabase();
    await database().query("SELECT 1");
    return Response.json({ ok: true, database: "connected" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ ok: false, database: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
