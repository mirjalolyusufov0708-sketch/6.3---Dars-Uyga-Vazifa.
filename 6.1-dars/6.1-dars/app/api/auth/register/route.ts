import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import { UserSchema } from "@/models/User";
import { sentCode } from "@/lib/mail";

export async function POST(req: NextRequest) {
  const { username, email, password } = await req.json();

  if (!username || !email || !password) {
    return NextResponse.json(
      { massage: "Barcha maydonalarni to'ldiring" },
      { status: 400 },
    );
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (foundUser && foundUser.isVerified) {
    return NextResponse.json(
      {
        massage: "Siz allaqachon ro'yxatdan o'tgansiz log in qilingiz mumkin",
      },
      {
        status: 400,
      },
    );
  }

  const hash = await bcrypt.hash(password, 12);

  const randomCode = Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 9),
  ).join("");

  if (foundUser) {
    foundUser.username = username;
    foundUser.email = email;
    foundUser.password = hash;
    foundUser.otp = randomCode;
    foundUser.otpTime = Date.now() + 190000;

    await foundUser.save();
    await sentCode(email, randomCode);
    return NextResponse.json({
      massage: "Tasdiqlash kodi emailmgizga jo'natildi.Tasdiqdan o'ting",
    });
  }

  await UserSchema.create({
    username,
    email,
    password: hash,
    otp: randomCode,
    otpTime: Date.now() + 190000,
  });

  await sentCode(email, randomCode);
  return NextResponse.json({
    massage: "Tasdiqlash kodi emailmgizga jo'natildi.Tasdiqdan o'ting",
  });
}
