import { NextRequest, NextResponse } from "next/server";
import { RegisterSchema } from "@/lib/validations/auth";
import dbConnect from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { User } from "@/models/user";
import { z } from "zod";
import { createSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const safeParseBodyRegister = RegisterSchema.safeParse(body);
  if (!safeParseBodyRegister.success) {
    return NextResponse.json(
      {
        error: "Invalid input",
        details: z.flattenError(safeParseBodyRegister.error),
      },
      { status: 400 },
    );
  }

  try {
    const { username, password, email } = safeParseBodyRegister.data;
    await dbConnect();
    const passwordHash = await hashPassword(password);
    const newUser = await User.create({ username, passwordHash, email });
    await createSession(newUser._id);
    return NextResponse.json(
      {
        success: true,
        data: { id: newUser._id.toString(), email, username },
      },
      { status: 201 },
    );
  } catch (e: unknown) {
    if (
      typeof e === "object" &&
      e !== null &&
      "code" in e &&
      e.code === 11000
    ) {
      return NextResponse.json(
        {
          error: "User with this email or username already exists",
        },
        { status: 409 },
      );
    } else {
      console.error(e);
      return NextResponse.json(
        { error: "Internal server error." },
        { status: 500 },
      );
    }
  }
}
