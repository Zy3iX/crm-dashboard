import crypto from "node:crypto";
import { Types } from "mongoose";
import dbConnect from "@/lib/db";
import { cookies } from "next/headers";
import { SessionType } from "@/types/auth";
import { Session } from "@/models/session";
import { SESSION_COOKIE_NAME } from "./constants/auth";

const SESSION_TTL_MS = 604800000; // 7 days in ms.

export const generateSessionToken = (): string => {
  return crypto.randomBytes(32).toString("hex");
};

export const hashSessionToken = (token: string): string => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

export const createSession = async (userId: Types.ObjectId): Promise<void> => {
  await dbConnect();
  const rawSessionToken = generateSessionToken();
  const tokenHash = hashSessionToken(rawSessionToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  const userSession: SessionType = {
    userId: userId,
    tokenHash: tokenHash,
    expiresAt: expiresAt,
  };
  await Session.create(userSession);
  const cookieStore = await cookies();
  cookieStore.set({
    name: SESSION_COOKIE_NAME,
    value: rawSessionToken,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
};

export const deleteSession = async (): Promise<void> => {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (typeof sessionCookie === "string") {
    await dbConnect();
    await Session.deleteOne({ tokenHash: hashSessionToken(sessionCookie) });
    cookieStore.delete(SESSION_COOKIE_NAME);
  }
};
