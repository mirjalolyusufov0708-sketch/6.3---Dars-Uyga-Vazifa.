import { connectDB } from "@/lib/db";
import { tokenGenerator } from "@/lib/auth";
import { UserSchema } from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, otp } = await req.json();

  if (!email || !otp) {
    return NextResponse.json(
      { message: "Email va otp bo'lishi shart" },
      { status: 400 },
    );
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (!foundUser) {
    return NextResponse.json(
      { message: "Foydalanuvchi topilmadi" },
      { status: 404 },
    );
  }

  if (!foundUser.otpTime || !foundUser.otp) {
    return NextResponse.json(
      { message: "Tasdiqlash kodi yo'q yoki eskirgan" },
      { status: 400 },
    );
  }

  if (Date.now() >= foundUser.otpTime) {
    return NextResponse.json({ message: "Kod vaqti tugagan" }, { status: 400 });
  }

  if (foundUser.otp && foundUser.otp !== String(otp)) {
    return NextResponse.json(
      { message: "Tasdiqlash kodi xato" },
      { status: 400 },
    );
  }

  foundUser.isVerified = true;
  foundUser.otp = "";
  foundUser.otpTime = 0;

  await foundUser.save();

  await tokenGenerator({
    email: foundUser.email,
    username: foundUser.username,
    id: foundUser._id.toString(),
  });

  return NextResponse.json({ message: "Muvaffaqiyatli" });
}
