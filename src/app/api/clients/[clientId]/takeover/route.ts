import { verifySession } from "@/lib/dal";
import dbConnect from "@/lib/db";
import { hasPermission } from "@/lib/permissions";
import { AuditLog } from "@/models/audit-log";
import { Client } from "@/models/client";
import isValidObjectId from "@/utils/isValidObjectId";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ clientId: string }> },
) {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  if (!hasPermission(session.role, "client:takeover")) {
    return NextResponse.json(
      { success: false, error: "Forbidden." },
      { status: 403 },
    );
  }

  let id: string;

  try {
    id = (await params).clientId;
    if (!isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid ID." },
        { status: 400 },
      );
    }
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 },
    );
  }

  try {
    await dbConnect();
    const client = await Client.findOneAndUpdate(
      { _id: id, activeManager: null },
      { $set: { activeManager: session.id } },
      {
        returnDocument: "after",
        runValidators: true,
        lean: true,
      },
    );

    if (!client) {
      if (await Client.exists({ _id: id })) {
        return NextResponse.json(
          { success: false, error: "Conflict." },
          { status: 409 },
        );
      }
      return NextResponse.json(
        { success: false, error: "Not found." },
        { status: 404 },
      );
    }

    await AuditLog.create({
      actorId: session.id,
      targetId: client._id,
      action: "client:takeover",
      changes: {
        activeManager: client.activeManager,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: client._id,
          firstName: client.firstName,
          lastName: client.lastName,
          activeManager: session.id,
        },
      },
      { status: 200 },
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error.",
      },
      {
        status: 500,
      },
    );
  }
}
