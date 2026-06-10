import { ObjectId } from "mongodb";
import { getDb } from "../config/mongodb";

interface IWishlist {
  _id?: ObjectId;
  userId: ObjectId;
  productId: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export default class Wishlist {
  static getCollection() {
    const db = getDb();
    return db.collection<IWishlist>("wishlists");
  }

  static async getWishlistByUser(userId: ObjectId) {
    const collection = this.getCollection();
    const wishlists = await collection
      .aggregate([
        { $match: { userId } },
        {
          $lookup: {
            from: "products",
            localField: "productId",
            foreignField: "_id",
            as: "product",
          },
        },
        { $unwind: "$product" },
      ])
      .toArray();

    return wishlists;
  }

  static async addWishlist(userId: ObjectId, productId: ObjectId) {
    const collection = this.getCollection();

    const existing = await collection.findOne({ userId, productId });
    if (!existing) throw new Error("Product already in wishlist");

    await collection.insertOne({
      userId,
      productId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return "Added to wishlist";
  }

  static async removeWishlist(id: ObjectId, userId: ObjectId) {
    const collection = this.getCollection();

    const wishlist = await collection.findOne({ _id: id });
    if (!wishlist) throw new Error("Wishlist not found");
    if (wishlist.userId.toString() !== userId.toString())
      throw new Error("Unauthorized");

    await collection.deleteOne({ _id: id });
    return "Success deleted from wishlist";
  }
}
