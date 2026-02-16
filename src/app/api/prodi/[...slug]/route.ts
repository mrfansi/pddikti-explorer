import { NextRequest, NextResponse } from "next/server";
import { pddiktiFetch, PddiktiApiError } from "@/lib/pddikti-client";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  const path = `/prodi/${slug.join("/")}`;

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
