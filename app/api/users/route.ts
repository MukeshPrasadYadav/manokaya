// app/api/users/route.ts

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User, { Role } from "@/models/User";
import Session from "@/models/Session";
import bcrypt from "bcrypt";
import { getSessionUser } from "@/lib/auth";

export interface UserDetails {
  name: string;
  number: string;
  id: string;
  role: "USER" | "ADMIN";
}

const sessionMaxAgeSeconds = 60 * 60 * 24 * 30;

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = (await request.json()) as {
      name?: unknown;
      number?: unknown;
      password?: unknown;
    };
    const { name, number, password } = body;

    if (
      typeof name !== "string" ||
      typeof number !== "string" ||
      name.trim().length === 0 ||
      number.trim().length !== 10
    ) {
      return NextResponse.json(
        { message: "Name and phone are required" },
        { status: 400 }
      );
    }

    let user = await User.findOne({ number: number.trim() });

    if (user) {
      const isAdmin = Number(user.role) === Role.ADMIN;
      const suppliedPassword =
        typeof password === "string" && password.length > 0
          ? password
          : isAdmin
            ? null
            : number.trim();

      if (
        !suppliedPassword ||
        !(await bcrypt.compare(suppliedPassword, user.password))
      ) {
        return NextResponse.json(
          { message: "Invalid phone number or password." },
          { status: 401 }
        );
      }
    } else {
      const accountPassword =
        typeof password === "string" && password.length > 0
          ? password
          : number.trim();
      const hashedPassword = await bcrypt.hash(accountPassword, 10);

      user = await User.create({
        name: name.trim(),
        number: number.trim(),
        password: hashedPassword,
      });
    }

    if (!user) {
      throw new Error("User account was not available after authentication.");
    }

    const sessionId = crypto.randomUUID();
    await Session.create({
      sessionId,
      userId: user._id,
      expiresAt: new Date(Date.now() + sessionMaxAgeSeconds * 1000),
    });

    const response = NextResponse.json({
      message: "Login successful",
      user: {
        id: user._id.toString(),
        name: user.name,
        number: user.number,
        role: Number(user.role) === Role.ADMIN ? "ADMIN" : "USER",
      },
    });

    response.cookies.set("sessionId", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: sessionMaxAgeSeconds,
    });

    return response;
  } catch (error) {
    console.error("POST /api/users error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser(
      request.cookies.get("sessionId")?.value
    );
    if (!user) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    return NextResponse.json(user, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("GET /api/users/me error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}