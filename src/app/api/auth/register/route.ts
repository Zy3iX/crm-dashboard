import { NextRequest, NextResponse } from "next/server";
import { RegisterSchema } from "@/lib/validations/auth";
import dbConnect from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { User } from "@/models/user";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = RegisterSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: "Error parsing data" }, { status: 400 });
  } else {
    await dbConnect();
    const username = result.data.username;
    const password = result.data.password;
    const email = result.data.email;

    const passwordHash = await hashPassword(password);

    await User.create({ username, passwordHash, email });
  }
}
