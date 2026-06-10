import Wishlist from "@/server/models/Wishlist";
import errorHandler from "@/server/helpers/errorHandler";
import { ObjectId } from "mongodb";

interface ICtx {
  params: Promise<{ id: string }>;
}

export async function DELETE(req: Request, ctx: ICtx) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) throw { message: "Please login first!", status: 401 };

    const { id } = await ctx.params;

    const message = await Wishlist.removeWishlist(
      new ObjectId(id),
      new ObjectId(userId),
    );

    return Response.json({ message }, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}
