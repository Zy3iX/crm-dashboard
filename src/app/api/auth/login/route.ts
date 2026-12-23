import dbConnect from "@/lib/db";
import { DUMMY_PASSWORD_HASH, verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";
import { LoginSchema } from "@/lib/validations/auth";
import { User } from "@/models/user";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch (e) {
    return NextResponse.json(
      { success: false, error: "Invalid JSON." },
      { status: 400 },
    );
  }

  const safeParseBodyLogin = LoginSchema.safeParse(body);

  if (!safeParseBodyLogin.success) {
    return NextResponse.json(
      {
        error: "Invalid input.",
        details: z.flattenError(safeParseBodyLogin.error),
      },
      { status: 400 },
    );
  }

  try {
    await dbConnect();
    const { password, email } = safeParseBodyLogin.data;
    const user = await User.findOne({ email }).select("+passwordHash");
    const hashToCheck = user ? user.passwordHash : DUMMY_PASSWORD_HASH
    const isValidPassword = await verifyPassword(password, hashToCheck)

    if (!user || !isValidPassword) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 },
      );
    }
    await createSession(user._id);
    return NextResponse.json(
      {
        success: true,
        data: {
          id: user._id.toString(),
          email: user.email,
          username: user.username,
        },
      },
      { status: 200 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 },
    );
  }
}
