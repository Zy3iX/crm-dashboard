import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Client } from "@/models/client";
import { ClientType } from "@/types/client";
import { verifySession } from "@/lib/dal";

export async function GET() {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  await dbConnect();
  const clients = await Client.find({});
  return Response.json(clients, {
    status: 200,
  });
}

export async function POST(request: Request) {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  

  try {
    await dbConnect();

    const body = (await request.json()) as Omit<
      ClientType,
      "createdAt" | "_id"
    >;

    if (!body.firstName || !body.phone) {
      return NextResponse.json({ error: "Invalid input." }, { status: 400 });
    }

    const newClient = await Client.create(body);
    return NextResponse.json(
      { success: true, data: newClient },
      { status: 201 },
    );
  } catch (e: unknown) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 },
    );
  }
}
