import { NextRequest, NextResponse } from "next/server";
import { RegisterSchema } from "@/lib/validations/auth";
import dbConnect from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { User } from "@/models/user";
import { z } from "zod";
import { verifySession } from "@/lib/dal";
import { hasPermission } from "@/lib/permissions";

export async function POST(request: NextRequest) {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  if (!hasPermission(session.role, "user:create")) {
    return NextResponse.json(
      { success: false, error: "Forbidden." },
      { status: 403 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Invalid JSON." },
      { status: 400 },
    );
  }

  const safeParseBodyRegister = RegisterSchema.safeParse(body);
  if (!safeParseBodyRegister.success) {
    return NextResponse.json(
      {
        error: "Invalid input.",
        details: z.flattenError(safeParseBodyRegister.error),
      },
      { status: 400 },
    );
  }

  try {
    const { username, password, email } = safeParseBodyRegister.data;
    await dbConnect();
    const passwordHash = await hashPassword(password);
    const user = await User.create({ username, passwordHash, email });
    return NextResponse.json(
      {
        success: true,
        data: { id: user._id.toString(), email, username },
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
          error: "User with this email or username already exists.",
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
