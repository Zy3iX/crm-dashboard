import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { hashSessionToken } from "./session";
import { SESSION_COOKIE_NAME } from "./constants/auth";
import dbConnect from "./db";
import { Session } from "@/models/session";
import { User } from "@/models/user";

export const verifySession = cache(async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  await dbConnect();
  const tokenHash = hashSessionToken(token);
  const session = await Session.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  }).lean();

  if (!session) {
    return null;
  }

  const user = await User.findById(session.userId)
    .select("username email avatar isMfaEnabled")
    .lean();

  if (!user) return null;

  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    isMfaEnabled: user.isMfaEnabled,
    avatar: user.avatar ?? null,
  };
});
