import User from "@/server/models/User";
import errorHandler from "@/server/helpers/errorHandler";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const token = await User.login(body.email, body.password);

    const cookieStore = await cookies();
    cookieStore.set("Authorization", `Bearer ${token}`);

    return Response.json({ message: "Login success" }, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
