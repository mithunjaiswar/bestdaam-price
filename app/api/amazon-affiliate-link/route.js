import { NextResponse } from "next/server";

const ASSOCIATE_TAG = "bestdaam0a-21";

function isAmazonIndiaHost(hostname) {
  const host = hostname.toLowerCase();
  return (
    host === "amazon.in" ||
    host.endsWith(".amazon.in") ||
    host === "amzn.in" ||
    host.endsWith(".amzn.in")
  );
}

function normalizeInput(value) {
  const input = String(value || "").trim();
  if (!input) return null;

  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    if (!isAmazonIndiaHost(url.hostname) || url.username || url.password) return null;
    url.protocol = "https:";
    return url;
  } catch {
    return null;
  }
}

function getAmazonProductId(url) {
  const match = url.pathname.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:[/?]|$)/i);
  return match?.[1]?.toUpperCase() || null;
}

async function resolveShortLink(sourceUrl) {
  let destination = sourceUrl;
  const signal = AbortSignal.timeout(10_000);
  const redirectStatuses = new Set([301, 302, 303, 307, 308]);

  for (let hop = 0; hop < 6; hop += 1) {
    const response = await fetch(destination, {
      redirect: "manual",
      headers: { "User-Agent": "PriceVichar Affiliate Link Builder" },
      signal,
    });

    if (!redirectStatuses.has(response.status)) {
      if (!response.ok) throw new Error("Amazon short link could not be resolved.");
      return destination;
    }

    const location = response.headers.get("location");
    if (!location) throw new Error("Amazon short link returned no destination.");

    const next = new URL(location, destination);
    if (next.protocol !== "https:" || !isAmazonIndiaHost(next.hostname)) {
      throw new Error("Amazon short link redirected outside Amazon India.");
    }
    destination = next;
  }

  throw new Error("Amazon short link redirected too many times.");
}

export async function POST(request) {
  const { url } = await request.json().catch(() => ({}));
  const sourceUrl = normalizeInput(url);

  if (!sourceUrl || !isAmazonIndiaHost(sourceUrl.hostname)) {
    return NextResponse.json(
      { error: "Paste an Amazon India or amzn.in link." },
      { status: 400 }
    );
  }

  let destination = sourceUrl;
  if (sourceUrl.hostname === "amzn.in" || sourceUrl.hostname.endsWith(".amzn.in")) {
    try {
      destination = await resolveShortLink(sourceUrl);
    } catch {
      return NextResponse.json(
        { error: "Amazon short link could not be resolved. Please try again." },
        { status: 422 }
      );
    }
  }

  if (!isAmazonIndiaHost(destination.hostname)) {
    return NextResponse.json(
      { error: "That link did not resolve to Amazon India." },
      { status: 400 }
    );
  }

  const productId = getAmazonProductId(destination);
  if (productId) {
    return NextResponse.json({
      url: `https://www.amazon.in/dp/${productId}?tag=${ASSOCIATE_TAG}`,
    });
  }

  destination.protocol = "https:";
  destination.search = "";
  destination.searchParams.set("tag", ASSOCIATE_TAG);
  return NextResponse.json({ url: destination.toString() });
}
