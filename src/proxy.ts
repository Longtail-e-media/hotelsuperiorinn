import { NextRequest, NextResponse } from "next/server";

/**
 * Full-site "coming soon" gate. Unlike a CMS-driven partial allow-list,
 * this project has no CMS yet — so UNDER_CONSTRUCTION is a simple
 * all-or-nothing env var toggle (see .env.example). Set it to "1" to
 * rewrite every route to the holding page at /under-construction; leave
 * unset/"0" to serve the real site.
 */
export function proxy(request: NextRequest) {
  if (process.env.UNDER_CONSTRUCTION !== "1") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (pathname === "/under-construction") {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/under-construction", request.url));
}

export const config = {
  matcher: ["/((?!_next|api).*)"],
};
