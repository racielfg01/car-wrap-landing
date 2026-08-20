import { NextResponse, type NextRequest } from "next/server";

// proxy.ts is the Next 16 replacement for middleware. It runs before routes
// are rendered; here it rewrites locale-less paths (/, /prueba, …) to their
// localized static page (/en, /es) so render never depends on cookies/headers
// and everything stays statically generated.
type Locale = "en" | "es";
const isLocale = (v: string): v is Locale =>
  v === "en" || v === "es";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";

  // Already on a localized path (e.g. /en, /es, /en/prueba) — pass through,
  // letting Next serve the static file directly.
  if (isLocale(first)) return NextResponse.next();

  const cookie = request.cookies.get("lang")?.value;
  const accept = request.headers.get("accept-language") ?? "";
  const locale: Locale =
    cookie === "en" || cookie === "es"
      ? cookie
      : /^\s*es([-_]|;|$)/i.test(accept)
        ? "es"
        : "en";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpe?g|webp|avif|gif|ico|mp4|webm|woff2?|json)$).*)",
  ],
};