
import { NextRequest, NextResponse } from "next/server";
import { buildHeaders } from "@/lib/pddikti-client";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  
  if (!id) {
    return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  }

  const BASE_URL = "https://api-pddikti.kemdiktisaintek.go.id";
  const url = `${BASE_URL}/pt/logo/${encodeURIComponent(id)}`;

  try {
    const headers = await buildHeaders();
    
    // We only need the custom headers for the upstream request
    // No need to set Next.js specific headers here
    const res = await fetch(url, {
      headers: {
        ...headers,
         // Some specific headers might be needed or forbidden for images, 
         // but standard ones from buildHeaders should work (Origin, Referer, UA, X-User-IP)
      },
      next: { revalidate: 3600 }, // Cache images for 1 hour
    });

    if (!res.ok) {
        // If image not found or error, return 404 or specific error
        return NextResponse.json(
            { error: `Failed to fetch image: ${res.status} ${res.statusText}` }, 
            { status: res.status }
        );
    }

    const contentType = res.headers.get("content-type") || "image/jpeg";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });

  } catch (err) {
    console.error("Image proxy error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
