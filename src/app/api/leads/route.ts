import dbConnect from "@/lib/db";
import { LeadSchema } from "@/lib/validations/lead";
import { Client } from "@/models/client";
import { NextRequest, NextResponse } from "next/server";
import z, { success } from "zod";

export async function POST(request: NextRequest) {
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

  const safeParseBodyLead = LeadSchema.safeParse(body);
  if (!safeParseBodyLead.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid input.",
        details: z.flattenError(safeParseBodyLead.error),
      },
      { status: 400 },
    );
  }

  try {
    await dbConnect();
    await Client.create({
      ...safeParseBodyLead.data,
      source: "Website",
      status: "New",
      notes: null,
      activeManager: null,
    });
    return NextResponse.json({ success: true }, { status: 201 });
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
