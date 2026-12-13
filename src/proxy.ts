import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE, negotiateLocale } from "@/i18n/config";
import { decryptSession, SESSION_COOKIE } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, maybeLocale, section] = pathname.split("/");

  if (!isLocale(maybeLocale)) {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(cookieLocale)
      ? cookieLocale
      : negotiateLocale(request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  // Optimistic check only: pages and server actions verify the session again.
  if (section === "dashboard" || section === "login") {
    const session = await decryptSession(request.cookies.get(SESSION_COOKIE)?.value);

    if (section === "dashboard" && !session) {
      const url = request.nextUrl.clone();
      url.pathname = `/${maybeLocale}/login`;
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
    if (section === "login" && session) {
      const url = request.nextUrl.clone();
      url.pathname = `/${maybeLocale}/dashboard`;
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
