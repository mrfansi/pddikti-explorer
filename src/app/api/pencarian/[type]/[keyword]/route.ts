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
    const data = await pddiktiFetch<any[]>(`/pencarian/${type}/${encodeURIComponent(keyword)}`);
    
    // Fix: Map 'prodi' response fields to match frontend expectations
    if (type === "prodi" && Array.isArray(data)) {
      const mappedData = data.map((item) => ({
        ...item,
        nama_pt: item.pt,
        nama_singkat: item.pt_singkat,
      }));
      return NextResponse.json(mappedData);
    }
    
    // Fix: Map 'dosen' and 'mhs' response fields (sinkatan_pt -> nama_singkat)
    if ((type === "dosen" || type === "mhs") && Array.isArray(data)) {
      const mappedData = data.map((item) => ({
        ...item,
        nama_singkat: item.sinkatan_pt,
      }));
      return NextResponse.json(mappedData);
    }

    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof PddiktiApiError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
