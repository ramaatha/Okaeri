import jwt from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET || "gc02_secret_key";

export function signToken(payload: object): string {
  return jwt.sign(payload, secretKey);
}

export function verifyToken(token: string) {
  return jwt.verify(token, secretKey);
}
