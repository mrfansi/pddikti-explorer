
import { promises as fs } from "fs";
import path from "path";

const BASE_URL = "https://api-pddikti.kemdiktisaintek.go.id";
const ORIGIN = "https://pddikti.kemdiktisaintek.go.id";
const REFERER = "https://pddikti.kemdiktisaintek.go.id/";

async function getPublicIp(): Promise<string> {
  try {
    const res = await fetch("https://api.ipify.org?format=text");
    if (res.ok) {
      return (await res.text()).trim();
    }
  } catch (err) {
    console.error("⚠️ Failed to fetch public IP:", err);
  }
  return "127.0.0.1";
}

async function debugPddikti() {
  const args = process.argv.slice(2);
  let input = args[0];

  if (!input) {
    console.error("❌ Error: No endpoint provided.");
    console.log(`
Usage:
  npx tsx pddikti.ts <endpoint_path>
  npx tsx pddikti.ts <full_url>

Examples:
  npx tsx pddikti.ts /pt/count
  npx tsx pddikti.ts /pencarian/pt/ugm
  npx tsx pddikti.ts https://api-pddikti.kemdiktisaintek.go.id/detail/pt/...
    `);
    process.exit(1);
  }

  console.log("🔍 PDDikti API Debugger");
  console.log("=======================");

  // 1. Determine Target URL
  let targetUrl: string;
  if (input.startsWith("http")) {
    targetUrl = input;
  } else {
    // Ensure leading slash
    if (!input.startsWith("/")) input = "/" + input;
    targetUrl = `${BASE_URL}${input}`;
  }

  // 2. Get IP for Headers
  process.stdout.write("📡 Fetching Public IP... ");
  const ip = await getPublicIp();
  console.log(`[${ip}]`);

  const headers = {
    "Content-Type": "application/json",
    Origin: ORIGIN,
    Referer: REFERER,
    "X-User-IP": ip,
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  };

  console.log(`� Requesting: ${targetUrl}`);
  // console.log("📋 Headers:", JSON.stringify(headers, null, 2));

  try {
    const startTime = performance.now();
    const res = await fetch(targetUrl, { headers });
    const duration = Math.round(performance.now() - startTime);

    if (!res.ok) {
      console.error(`\n❌ Failed: ${res.status} ${res.statusText}`);
      const text = await res.text();
      console.error("   Response Body:", text);
      process.exit(1);
    }

    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const data = await res.json();
      console.log(`\n✅ Success (${duration}ms)`);
      console.log("---------------------------------------------------");
      console.dir(data, { depth: null, colors: true });
      console.log("---------------------------------------------------");
    } else {
      const text = await res.text();
      console.log(`\n✅ Success (${duration}ms) - Non-JSON Response`);
      console.log(text.slice(0, 1000));
    }

  } catch (err) {
    console.error("\n❌ Error:", err);
    process.exit(1);
  }
}

debugPddikti();
