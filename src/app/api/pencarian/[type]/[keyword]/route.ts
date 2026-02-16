import { NextRequest, NextResponse } from "next/server";
import { pddiktiFetch, PddiktiApiError } from "@/lib/pddikti-client";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ type: string; keyword: string }> },
) {
  const { type, keyword } = await params;
  const validTypes = ["all", "mhs", "dosen", "pt", "prodi"];

  if (!validTypes.includes(type)) {
    return NextResponse.json(
      { error: `Invalid search type: ${type}` },
      { status: 400 },
    );
  }

  try {
    const data = await pddiktiFetch(`/pencarian/${type}/${encodeURIComponent(keyword)}`);
    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof PddiktiApiError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
