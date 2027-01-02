import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { collectAccountData } from "@/lib/account-export";

// GDPR data export: one JSON document with everything tied to the calling
// user, so they can take their data with them.
export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payload = await collectAccountData(session.userId, Boolean(session.impersonatorId));
    const filename = `rent-tool-data-${session.userId}-${payload.exportedAt.slice(0, 10)}.json`;
    return new NextResponse(JSON.stringify(payload, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (err) {
    console.error("Route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
