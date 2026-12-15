import dbConnect from "@/lib/db";
import { Client } from "@/models/client";
import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "@/lib/dal";
import isValidObjectId from "@/utils/isValidObjectId";
import { hasPermission } from "@/lib/permissions";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ clientId: string }>;
  },
) {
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

  let id: string;

  try {
    id = (await params).clientId;
    if (!isValidObjectId(id)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid ID.",
        },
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
    const client = await Client.findById(id)
      .select(
        "_id firstName lastName email phone preferredLanguage fromCountry notes birthDate status source activeManager",
      )
      .populate("activeManager", "username")
      .lean();

    if (!client) {
      return NextResponse.json(
        {
          success: false,
          error: "Not Found.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          id: client._id,
          firstName: client.firstName,
          lastName: client.lastName,
          phone: client.phone,
          email: client.email,
          preferredLanguage: client.preferredLanguage,
          fromCountry: client.fromCountry,
          notes: client.notes,
          birthDate: client.birthDate,
          status: client.status,
          source: client.source,
          activeManager: client.activeManager,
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
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ clientId: string }>;
  },
) {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  if (!hasPermission(session.role, "client:delete")) {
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
        {
          success: false,
          error: "Bad Request.",
        },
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
    const client = await Client.deleteOne({ _id: id });

    if (!client || client.deletedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Not Found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          deleted: client.acknowledged,
        },
      },
      { status: 200 },
    );
  } catch (e: unknown) {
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
