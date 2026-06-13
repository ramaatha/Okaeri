import { ObjectId } from "mongodb";
import { getDb } from "../config/mongodb";
import { hashPassword, comparePassword } from "../helpers/bcrypt";
import { signToken } from "../helpers/jwt";
import { z } from "zod";

interface IUser {
  _id?: ObjectId;
  name?: string;
  username: string;
  email: string;
  password: string;
}

const registerSchema = z.object({
  name: z.string().optional(),
  username: z
    .string({ error: "Username is required" })
    .min(3, "Username must be at least 3 characters"),
  email: z.email("Invalid email format"),
  password: z
    .string({ error: "Password is required" })
    .min(5, "Password must be at least 5 characters"),
});

const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export default class User {
  static async getCollection() {
    const db = await getDb();
    return db.collection<IUser>("users");
  }

  static async register(payload: IUser) {
    registerSchema.parse(payload);

    const collection = await this.getCollection();

    const existingUser = await collection.findOne({
      $or: [{ username: payload.username }, { email: payload.email }],
    });
    if (existingUser)
      throw { message: "Username or email already exists", status: 400 };

    payload.password = await hashPassword(payload.password);
    await collection.insertOne(payload);

    return "Register success!";
  }

  static async login(email: string, password: string) {
    loginSchema.parse({ email, password });

    const collection = await this.getCollection();

    const user = await collection.findOne({ email });
    if (!user) throw { message: "Invalid email/password", status: 401 };

    const isValid = await comparePassword(password, user.password);
    if (!isValid) throw { message: "Invalid email/password", status: 401 };

    const token = signToken({ _id: user._id, email: user.email });

    return token;
  }

  static async getUserById(id: ObjectId) {
    const collection = await this.getCollection();

    return collection.findOne({ _id: id });
  }
}
