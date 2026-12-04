import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { PostSchema } from "@/models/post";
import { isValidObjectId } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export type ParamsType = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: ParamsType) {
  const { id } = await params;
  if (!isValidObjectId(id)) {
    return NextResponse.json(
      { message: "ObjectId xato berilgan" },
      { status: 400 },
    );
  }
  await connectDB();
  const post = await PostSchema.findById(id);

  if (!post) {
    return NextResponse.json({ message: "Maqola topilmadi" }, { status: 404 });
  }
  return NextResponse.json(post);
}

export async function PUT(req: NextRequest, { params }: ParamsType) {
  const { id } = await params;
  const { title, text } = await req.json();
  if (!isValidObjectId(id)) {
    return NextResponse.json(
      { message: "ObjectId xato berilgan" },
      { status: 400 },
    );
  }
  await connectDB();
  const post = await PostSchema.findById(id);

  if (!post) {
    return NextResponse.json({ message: "Maqola topilmadi" }, { status: 404 });
  }

  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { message: "Avval tizimga kiring" },
      { status: 401 },
    );
  }

  console.log(post.author.toString());

  if (post.author.toString() !== user._id.toString()) {
    return NextResponse.json(
      { message: "Bu maqola sizniki emas" },
      { status: 403 },
    );
  }

  post.title = title;
  post.text = text;

  await post.save();
  return NextResponse.json({ message: "Maqola o'zgartirildi" });
}
