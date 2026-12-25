// app/api/Enquires/[id]/route.ts

import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Enquiry from "@/models/Enquiry";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const user = await getSessionUser(
      request.cookies.get("sessionId")?.value
    );

    if (!user) {
      return NextResponse.json(
        { message: "Authentication required." },
        { status: 401 }
      );
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Admin access required." },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid enquiry ID." },
        { status: 400 }
      );
    }

    await connectDB();

    const enquiry = await Enquiry.findById(id).lean();

    if (!enquiry) {
      return NextResponse.json(
        { message: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: enquiry._id.toString(),
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      course: enquiry.course,
      message: enquiry.message,
      date : enquiry.createdAt
    });

  } catch (error) {
    console.error("GET /api/Enquires/[id] error:", error);

    return NextResponse.json(
      { message: "Unable to load enquiry details." },
      { status: 500 }
    );
  }
}
