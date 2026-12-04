import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "./db";
import { UserSchema } from "@/models/User";

type UserPayload = {
  id: string;
  email: string;
  username: string;
};

export async function tokenGenerator(payload: UserPayload): Promise<string> {
  const secret = process.env.SECRET;
  if (!secret) {
    throw new Error("SECRET environment variable is required");
  }

  const token = jwt.sign(payload, secret, {
    expiresIn: "10d",
  });

  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 10,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return token;
}

export async function clearLoginCookies() {
  const cookieStore = await cookies();
  cookieStore.delete("token");
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const secret = process.env.SECRET;
    if (!secret) {
      throw new Error("SECRET environment variable is required");
    }

    const user = jwt.verify(token, secret) as UserPayload;
    await connectDB();
    const foundeUser = await UserSchema.findById(user.id);

    if (!foundeUser) return null;

    return foundeUser;
  } catch {
    return null;
  }
}
