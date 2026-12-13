import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Client, Client } from "@/models/client";
import { ClientType } from "@/types/client";
import { verifySession } from "@/lib/dal";
import { ClientSchema } from "@/lib/validations/client";
import z from "zod";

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
  return NextResponse.json(
    { success: true, data: clients },
    {
      status: 200,
    },
  );
}

export async function POST(request: NextRequest) {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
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
    const { ...fields } = safeParseBodyClient;
    const client = await Client.create({fields})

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

  // try {
  //   await dbConnect();

  //   const body = (await request.json()) as Omit<
  //     ClientType,
  //     "createdAt" | "_id"
  //   >;

  //   if (!body.firstName || !body.phone) {
  //     return NextResponse.json({ error: "Invalid input." }, { status: 400 });
  //   }

  //   const newClient = await Client.create(body);
  //   return NextResponse.json(
  //     { success: true, data: newClient },
  //     { status: 201 },
  //   );
  // } catch (e: unknown) {
  //   console.error(e);
  //   return NextResponse.json(
  //     { success: false, error: "Internal server error." },
  //     { status: 500 },
  //   );
  // }
}
