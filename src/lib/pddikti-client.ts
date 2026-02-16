const BASE_URL = "https://api-pddikti.kemdiktisaintek.go.id";
const ORIGIN = "https://pddikti.kemdiktisaintek.go.id";
const REFERER = "https://pddikti.kemdiktisaintek.go.id/";

/** Build the required headers for PDDikti API requests. */
export async function buildHeaders(): Promise<Record<string, string>> {
  // Fetch the public IP dynamically
  let publicIp = "127.0.0.1";
  try {
    const ipRes = await fetch("https://api.ipify.org?format=text", {
      next: { revalidate: 300 }, // cache IP for 5 minutes
    });
    if (ipRes.ok) {
      publicIp = (await ipRes.text()).trim();
    }
  } catch {
    // Fallback silently — some environments block outbound IP lookups
  }

  return {
    "Content-Type": "application/json",
    Origin: ORIGIN,
    Referer: REFERER,
    "X-User-IP": publicIp,
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  };
}

export class PddiktiApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "PddiktiApiError";
  }
}

/**
 * Fetch data from the PDDikti upstream API.
 * All requests go through this single utility so headers / error handling are centralized.
 */
export async function pddiktiFetch<T>(endpoint: string): Promise<T> {
  const headers = await buildHeaders();
  // Encode each path segment to handle base64 IDs containing = / + etc.
  // Decode first to avoid double-encoding (Next.js params may already be encoded).
  const encodedPath = endpoint
    .split("/")
    .map((seg) => {
      try {
        return encodeURIComponent(decodeURIComponent(seg));
      } catch {
        return encodeURIComponent(seg);
      }
    })
    .join("/");
  const url = `${BASE_URL}${encodedPath}`;

  const res = await fetch(url, {
    headers,
    next: { revalidate: 60 }, // cache upstream responses for 60s
  });

  if (!res.ok) {
    throw new PddiktiApiError(
      res.status,
      `PDDikti API error: ${res.status} ${res.statusText}`,
    );
  }

  return res.json() as Promise<T>;
}
