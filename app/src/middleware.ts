import errorHandler from "@/server/helpers/errorHandler";
import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  try {
    const token = request.cookies.get("Authorization")?.value;
    if (!token) throw { message: "Please login first!", status: 401 };

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", payload._id as string);
    requestHeaders.set("x-user-email", payload.email as string);

    return NextResponse.next({ request: { headers: requestHeaders } });
  } catch (err) {
    return errorHandler(err);
  }
}

export const config = {
  matcher: ["/api/wishlist", "/api/wishlist/:path*"],
};
