// app/api/admin/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/db";
import User, { Role } from "@/models/User";
import Session from "@/models/Session";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

const sessionMaxAgeSeconds = 60 * 60 * 24 * 30;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Enter a valid email address and password." },
        { status: 400 }
      );
    }

    await connectDB();
    const user = await User.findOne({
      email: result.data.email.toLowerCase(),
      role: Role.ADMIN,
    }).select("_id name number password role");

    if (!user || !(await bcrypt.compare(result.data.password, user.password))) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const sessionId = crypto.randomUUID();
    await Session.create({
      sessionId,
      userId: user._id,
      expiresAt: new Date(Date.now() + sessionMaxAgeSeconds * 1000),
    });

    const response = NextResponse.json({ message: "Sign in successful." });

    response.cookies.set("sessionId", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: sessionMaxAgeSeconds,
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
