import { NextRequest, NextResponse } from "next/server";
import { getAccountView, listAccountIds } from "@/lib/portfolio";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const ids = await listAccountIds();
    const requested = req.nextUrl.searchParams.get("account") ?? "baseline";
    if (!ids.includes(requested)) {
      return NextResponse.json(
        { error: `Unknown account '${requested}'`, accounts: ids },
        { status: 404 },
      );
    }
    const view = await getAccountView(requested);
    return NextResponse.json(view);
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Failed to load portfolio",
      },
      { status: 500 },
    );
  }
}
