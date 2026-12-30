import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COUNTDOWN_CONFIG } from "@/config/birthday";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Lock the main birthday page until the countdown ends
  if (pathname === "/") {
    const unlockAt = new Date(COUNTDOWN_CONFIG.targetDateIso).getTime();
    if (Date.now() < unlockAt) {
      const url = request.nextUrl.clone();
      url.pathname = "/countdown";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
