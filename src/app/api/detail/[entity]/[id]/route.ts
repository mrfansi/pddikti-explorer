import { NextRequest, NextResponse } from "next/server";
import { pddiktiFetch, PddiktiApiError } from "@/lib/pddikti-client";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ entity: string; id: string }> },
) {
  const { entity, id } = await params;
  const validEntities = ["mhs", "pt"];

  if (!validEntities.includes(entity)) {
    return NextResponse.json(
      { error: `Invalid entity: ${entity}` },
      { status: 400 },
    );
  }

  try {
    const data = await pddiktiFetch(`/detail/${entity}/${id}`);
    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof PddiktiApiError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
