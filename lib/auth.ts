// lib/auth.ts
import { connectDB } from "@/lib/db";
import User, { Role } from "@/models/User";
import Session from "@/models/Session";

export interface AuthenticatedUser {
  id: string;
  name: string;
  number: string;
  role: "USER" | "ADMIN";
}

export async function getSessionUser(
  sessionId: string | undefined
): Promise<AuthenticatedUser | null> {
  if (!sessionId) return null;

  await connectDB();

  const session = await Session.findOne({
    sessionId,
    expiresAt: { $gt: new Date() },
  }).select("userId");

  if (!session) return null;

  const user = await User.findById(session.userId).select(
    "_id name number role"
  );

  if (!user) return null;

  return {
    id: user._id.toString(),
    name: user.name,
    number: user.number,
    role: Number(user.role) === Role.ADMIN ? "ADMIN" : "USER",
  };
}
