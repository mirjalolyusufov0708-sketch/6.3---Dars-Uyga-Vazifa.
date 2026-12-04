import { clearLoginCookies } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST() {
  await clearLoginCookies();
  return NextResponse.json({ message: "Tizimdan chiqdingiz" });
}
