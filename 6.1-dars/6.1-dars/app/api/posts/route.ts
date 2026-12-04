import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PostSchema } from "@/models/post";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  await connectDB();

  const posts = await PostSchema.find();
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ message: "Avval tizimga kiring" });
  }

  const { title, text } = await req.json();

  if (!title || !text) {
    return NextResponse.json(
      { message: "Barcha maydonlar kiritilishi shart" },
      { status: 400 },
    );
  }
  await PostSchema.create({ title, text, author: user._id });

  return NextResponse.json({ message: "Maqola yaratildi" });
}
