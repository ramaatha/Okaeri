import User from "@/server/models/User";
import errorHandler from "@/server/helpers/errorHandler";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = await User.register(body);

    return Response.json({ message }, { status: 201 });
  } catch (error) {
    return errorHandler(error);
  }
}
