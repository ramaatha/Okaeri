import Wishlist from "@/server/models/Wishlist";
import errorHandler from "@/server/helpers/errorHandler";
import { ObjectId } from "mongodb";

export async function GET(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) throw { message: "Please login first!", status: 401 };

    const wishlists = await Wishlist.getWishlistByUser(new ObjectId(userId));

    return Response.json(wishlists, { status: 200 });
  } catch (error) {
    return errorHandler(error);
  }
}

export async function POST(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) throw { message: "Please login first!", status: 401 };

    const body = await req.json();

    const message = await Wishlist.addWishlist(
      new ObjectId(userId),
      new ObjectId(body.productId),
    );

    return Response.json({ message }, { status: 201 });
  } catch (error) {
    return errorHandler(error);
  }
}
