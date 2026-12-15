import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Client } from "@/models/client";
import { verifySession } from "@/lib/dal";
import { ClientSchema } from "@/lib/validations/client";
import z from "zod";
import { hasPermission } from "@/lib/permissions";

export async function GET() {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  if (!hasPermission(session.role, "client:read")) {
    return NextResponse.json(
      { success: false, error: "Forbidden." },
      { status: 403 },
    );
  }

  try {
    await dbConnect();
    const clients = await Client.find({})
      .sort({ createdAt: -1 })
      .select(
        "_id firstName lastName phone preferredLanguage status createdAt activeManager",
      )
      .populate("activeManager", "username")
      .lean();

    return NextResponse.json(
      { success: true, data: clients },
      {
        status: 200,
      },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  if (!hasPermission(session.role, "client:create")) {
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

  const safeParseBodyClient = ClientSchema.safeParse(body);

  if (!safeParseBodyClient.success) {
    return NextResponse.json(
      { success: false, details: z.flattenError(safeParseBodyClient.error) },
      { status: 400 },
    );
  }

  try {
    await dbConnect();
    const client = await Client.create({ ...safeParseBodyClient.data });
    return NextResponse.json(
      {
        success: true,
        data: {
          id: client._id,
          firstName: client.firstName,
          lastName: client.lastName,
        },
      },
      { status: 201 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error.",
      },
      { status: 500 },
    );
  }
}
