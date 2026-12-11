import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Client } from "@/models/client";
import { ClientType } from "@/types/client";

export async function GET() {
  await dbConnect();
  const clients = await Client.find({});
  return Response.json(clients, {
    status: 200,
  });
}

export async function POST(request: Request) {
  try {
    await dbConnect();

    const body = (await request.json()) as Omit<
      ClientType,
      "createdAt" | "_id"
    >;

    if (!body.firstName || !body.phone) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const newClient = await Client.create(body);
    return NextResponse.json(
      { success: true, data: newClient },
      { status: 201 },
    );
  } catch (err: unknown) {
    const errorMessage =
      err instanceof Error ? err.message : "An unexpected error occured.";
      
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 400 },
    );
  }
}
