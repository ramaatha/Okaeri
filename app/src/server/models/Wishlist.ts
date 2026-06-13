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
  static async getCollection() {
    const db = await getDb();
    return db.collection<IWishlist>("Wishlists");
  }

  static async getWishlistByUser(userId: ObjectId) {
    const collection = await this.getCollection();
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
    const collection = await this.getCollection();

    const existing = await collection.findOne({ userId, productId });
    if (existing)
      throw {
        message: "This product is already in your wishlist",
        status: 400,
      };

    const result = await collection.insertOne({
      userId,
      productId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return {
      message: "Added to your wishlist",
      wishlistId: result.insertedId.toString(),
    };
  }

  static async findByUserAndProduct(userId: ObjectId, productId: ObjectId) {
    const collection = await this.getCollection();
    return collection.findOne({ userId, productId });
  }

  static async removeWishlist(id: ObjectId, userId: ObjectId) {
    const collection = await this.getCollection();

    const wishlist = await collection.findOne({ _id: id });
    if (!wishlist) throw { message: "Wishlist not found", status: 404 };
    if (wishlist.userId.toString() !== userId.toString())
      throw { message: "Unauthorized", status: 403 };

    await collection.deleteOne({ _id: id });
    return "Success delete item from your wishlist";
  }
}
