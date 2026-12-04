import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { UserSchema } from "@/models/User";
import { sentCode } from "@/lib/mail";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { message: "Barcha maydonlarni to'ldiring" },
      { status: 400 },
    );
  }

  await connectDB();

  const foundUser = await UserSchema.findOne({ email });

  if (!foundUser) {
    return NextResponse.json(
      {
        message: "Foydalanuvchi topilmadi. Avval ro'yxatdan o'ting.",
      },
      { status: 401 },
    );
  }

  const decode = await bcrypt.compare(password, foundUser.password);

  if (decode && foundUser.isVerified) {
    const randomCode = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 10),
    ).join("");
    foundUser.otp = randomCode;
    foundUser.otpTime = Date.now() + 190000;
    await foundUser.save();
    await sentCode(email, randomCode);
    return NextResponse.json({
      message: "Emailingizga tasdiqlash kodi yuborildi.",
    });
  } else {
    return NextResponse.json(
      {
        message: "Parol noto'g'ri yoki emailingiz tasdiqlanmagan.",
      },
      { status: 401 },
    );
  }
}
