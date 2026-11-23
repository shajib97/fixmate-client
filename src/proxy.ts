import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const publicOrigin = process.env.NEXT_PUBLIC_FIXMATE_AUTH_URL;
  const host = request.nextUrl.hostname;

  if (
    process.env.VERCEL_ENV === "production" &&
    publicOrigin &&
    host.startsWith("fixmate-client-") &&
    host.endsWith(".vercel.app") &&
    host !== new URL(publicOrigin).hostname
  ) {
    return NextResponse.redirect(
      new URL(request.nextUrl.pathname + request.nextUrl.search, publicOrigin),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
