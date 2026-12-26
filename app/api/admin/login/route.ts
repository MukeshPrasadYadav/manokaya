// app/api/admin/login/route.ts
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import User, { Role } from "@/models/User";
import Session from "@/models/Session";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

const sessionMaxAgeSeconds = 60 * 60 * 24 * 30;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Enter a valid email address and password." },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const email = parsed.data.email.toLowerCase();
    const user = await User.findOne({
      email,
      role: Role.ADMIN,
    }).select("_id password role");

    if (!user || parsed.data.password !== user.password) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + sessionMaxAgeSeconds * 1000);

    await Session.create({
      sessionId,
      userId: user._id,
      expiresAt,
    });

    const response = NextResponse.json({ message: "Sign in successful." });

    response.cookies.set("sessionId", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: sessionMaxAgeSeconds,
      expires: expiresAt,
    });

    return response;
  } catch (error) {
    console.error("POST /api/admin/login error:", error);
    return NextResponse.json(
      { message: "Unable to sign in right now. Please try again." },
      { status: 500 }
    );
  }
}
