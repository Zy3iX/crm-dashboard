import dbConnect from "@/lib/db";
import { Client } from "@/models/client";
import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "@/lib/dal";
import isValidObjectId from "@/utils/isValidObjectId";
import { hasPermission } from "@/lib/permissions";
import { z } from "zod";
import {
  AdminUpdateClientSchema,
  ManagerUpdateClientSchema,
} from "@/lib/validations/client";
import { AuditLog } from "@/models/audit-log";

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

export async function PATCH(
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

  if (!hasPermission(session.role, "client:update")) {
    return NextResponse.json(
      { success: false, error: "Forbidden." },
      { status: 403 },
    );
  }

  let id: string;
  let body: unknown;

  try {
    id = (await params).clientId;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, error: "Bad Request." },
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
    body = await request.json();
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Invalid JSON." },
      { status: 400 },
    );
  }

  const safeParseBodyPartial = hasPermission(session.role, "client:manage")
    ? AdminUpdateClientSchema.safeParse(body)
    : ManagerUpdateClientSchema.safeParse(body);

  if (!safeParseBodyPartial.success) {
    return NextResponse.json(
      {
        success: false,
        details: z.flattenError(safeParseBodyPartial.error),
      },
      { status: 400 },
    );
  }

  if (Object.keys(safeParseBodyPartial.data).length === 0) {
    return NextResponse.json(
      { success: false, error: "At least one field should be changed." },
      { status: 400 },
    );
  }

  const hasClientManageAccess = hasPermission(session.role, "client:manage");

  try {
    await dbConnect();
    const client = await Client.findOneAndUpdate(
      hasClientManageAccess
        ? { _id: id }
        : { _id: id, activeManager: session.id },
      { $set: safeParseBodyPartial.data },
      {
        returnDocument: "after",
        runValidators: true,
        lean: true,
      },
    );

    if (!client) {
      if (await Client.exists({ _id: id })) {
        return NextResponse.json(
          { success: false, error: "Forbidden." },
          { status: 403 },
        );
      }
      return NextResponse.json(
        { success: false, error: "Client not found" },
        { status: 404 },
      );
    }

    await AuditLog.create({
      action: Object.hasOwn(safeParseBodyPartial.data, "activeManager")
        ? "client:reassign"
        : "client:update",
      actorId: session.id,
      targetId: id,
      changes: safeParseBodyPartial.data,
    });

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

    await AuditLog.create({
      actorId: session.id,
      targetId: id,
      action: "client:delete",
      changes: {
        _id: id,
      },
    });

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
