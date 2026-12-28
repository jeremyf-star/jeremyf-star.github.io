import { NextResponse } from "next/server";
import { getFundView } from "@/lib/portfolio";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const view = await getFundView();
    return NextResponse.json(view);
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Failed to load fund",
      },
      { status: 500 },
    );
  }
}
