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
  name: z.string().max(25).optional(),
  username: z.string().min(3, "Username is required").max(25),
  email: z.email("Invalid email format"),
  password: z.string().min(5, "Password must be at least 5 characters").max(12),
});

const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(1, "Password is required").max(12),
});

export default class User {
  static getCollection() {
    const db = getDb();
    return db.collection<IUser>("users");
  }

  static async register(payload: IUser) {
    registerSchema.parse(payload);

    const collection = this.getCollection();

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

    const collection = this.getCollection();

    const user = await collection.findOne({ email });
    if (!user) throw { message: "Invalid email/password", status: 401 };

    const isValid = await comparePassword(password, user.password);
    if (!isValid) throw { message: "Invalid email/password", status: 401 };

    const token = signToken({ _id: user._id, email: user.email });

    return token;
  }

  static async getUserById(id: ObjectId) {
    const collection = this.getCollection();

    return collection.findOne({ _id: id });
  }
}
