import { ObjectId } from "mongodb";
import { getDb } from "../config/mongodb";

export interface IProduct {
  _id?: ObjectId;
  name: string;
  slug: string;
  description: string;
  excerpt: string;
  price: number;
  category: string;
  tags: string[];
  thumbnail: string;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

export default class Product {
  static async getCollection() {
    const db = await getDb();
    return db.collection<IProduct>("products");
  }

  static async getProducts(
    search: string = "",
    page: number = 1,
    limit: number = 8,
  ) {
    const collection = await this.getCollection();
    const query = search ? { name: { $regex: search, $options: "i" } } : {};
    const skip = (page - 1) * limit;
    const products = await collection
      .find(query)
      .skip(skip)
      .limit(limit)
      .toArray();
    const total = await collection.countDocuments(query);
    return { products, total };
  }

  static async getProductBySlug(slug: string) {
    const collection = await this.getCollection();
    return collection.findOne({ slug });
  }

  static async getFeaturedProducts(limit: number = 8) {
    const collection = await this.getCollection();
    return collection.find().limit(limit).toArray();
  }
}
