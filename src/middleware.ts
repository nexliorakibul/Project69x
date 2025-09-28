import { NextResponse } from "next/server";
import { auth } from "@/src/auth";

const publicPaths = ["/", "/api/auth", "/api/auth/signin", "/api/auth/callback"];

export async function middleware(req: Request) {
  const { pathname } = new URL(req.url);
  if (publicPaths.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }
  const session = await auth();
  if (!session) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
