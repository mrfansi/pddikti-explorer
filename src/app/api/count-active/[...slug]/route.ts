import { NextRequest, NextResponse } from "next/server";
import { pddiktiFetch, PddiktiApiError } from "@/lib/pddikti-client";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  // Support both /api/mahasiswa/count-active and /api/dosen/count-active
  const entity = slug[0]; // "mahasiswa" or "dosen"
  const path = `/${entity}/count-active`;

  try {
    const data = await pddiktiFetch(path);
    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof PddiktiApiError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
