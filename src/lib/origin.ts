const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

export function publicOrigin(request: Request): string | null {
  const origin = request.headers.get("origin")?.trim() ?? "";
  if (origin === "") return null;
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return null;
  }
  if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    return null;
  }
  if (url.protocol === "https:") return url.origin;
  if (url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname)) return url.origin;
  return null;
}
