import { cookies } from "next/headers";
import errorHandler from "@/server/helpers/errorHandler";
import { verify } from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const authToken = cookieStore.get("Authorization")?.value;
    if (!authToken) throw { message: "Please login first!", status: 401 };

    const [type, token] = authToken.split(" ");
    if (type !== "Bearer")
      throw { message: "Please login first!", status: 401 };

    const decoded = verify(token, process.env.JWT_SECRET as string) as {
      _id: string;
      email: string;
      iat: number;
    };

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", decoded._id);
    requestHeaders.set("x-user-email", decoded.email);

    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  } catch (err) {
    return errorHandler(err);
  }
}

export const config = {
  matcher: ["/api/wishlist", "/api/wishlist/:path*"],
};
