const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

function parseOrigin(value: string): URL | null {
  try {
    const url = new URL(value);
    if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      return null;
    }
    return url;
  } catch {
    return null;
  }
}

function allowedEmailHost(hostname: string): boolean {
  if (LOCAL_HOSTS.has(hostname)) return true;
  if (hostname === "cargodriver101.com" || hostname === "www.cargodriver101.com") return true;
  return false;
}

export function publicOrigin(request: Request): string | null {
  const origin = request.headers.get("origin")?.trim() ?? "";
  if (origin === "") return null;
  const url = parseOrigin(origin);
  if (!url) return null;
  if (url.protocol === "https:") return url.origin;
  if (url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname)) return url.origin;
  return null;
}

export function trustedEmailOrigin(request: Request): string | null {
  const configured = process.env.CARGODRIVER101_PUBLIC_ORIGIN?.trim() ?? "";
  if (configured !== "") {
    const url = parseOrigin(configured.endsWith("/") ? configured.slice(0, -1) : configured);
    if (!url) return null;
    if (url.protocol === "https:") return url.origin;
    if (url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname)) return url.origin;
    return null;
  }

  const origin = publicOrigin(request);
  if (!origin) return null;
  const host = new URL(origin).hostname;
  return allowedEmailHost(host) ? origin : null;
}
