import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { UserDocument } from "../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "development-secret";
const TOKEN_EXPIRY = "7d";

export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hashed: string) {
  return bcrypt.compare(password, hashed);
}

export function generateToken(user: UserDocument) {
  return jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    },
    JWT_SECRET,
    { expiresIn: TOKEN_EXPIRY },
  );
}

export interface AuthTokenPayload {
  id: string;
  email: string;
  name: string;
  iat: number;
  exp: number;
}

export function verifyToken(token?: string) {
  if (!token) {
    throw new Error("Missing authentication token");
  }

  return jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
}
