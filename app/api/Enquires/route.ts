
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Enquiry from "@/models/Enquiry";

export async function GET(request: NextRequest) {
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

    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim() || "";
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const page = Math.max(
      1,
      Number(searchParams.get("page")) || 1
    );

    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit")) || 10)
    );

    const filter: Record<string, unknown> = {};

    // Search by name, phone number or email.
    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const searchRegex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { name: searchRegex },
        { phone: searchRegex },
        { email: searchRegex },
      ];
    }

    // Date filtering.
    const createdAt: Record<string, Date> = {};

    if (from) {
      const fromDate = new Date(`${from}T00:00:00.000Z`);

      if (Number.isNaN(fromDate.getTime())) {
        return NextResponse.json(
          { message: "Invalid from date." },
          { status: 400 }
        );
      }

      createdAt.$gte = fromDate;
    }

    if (to) {
      const toDate = new Date(`${to}T00:00:00.000Z`);

      if (Number.isNaN(toDate.getTime())) {
        return NextResponse.json(
          { message: "Invalid to date." },
          { status: 400 }
        );
      }

      // Include the entire selected end date.
      toDate.setUTCDate(toDate.getUTCDate() + 1);
      createdAt.$lt = toDate;
    }

    if (from && to && from > to) {
      return NextResponse.json(
        { message: "From date cannot be after to date." },
        { status: 400 }
      );
    }

    if (Object.keys(createdAt).length > 0) {
      filter.createdAt = createdAt;
    }

    const skip = (page - 1) * limit;

    const [enquiries, total] = await Promise.all([
      Enquiry.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Enquiry.countDocuments(filter),
    ]);

    return NextResponse.json({
      data: enquiries.map((enquiry) => ({
        id: enquiry._id.toString(),
        name: enquiry.name,
        contactNumber: enquiry.phone,
        email: enquiry.email,
        therapyType: enquiry.course,
        createdAt: enquiry.createdAt,
      })),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("GET /api/Enquires error:", error);

    return NextResponse.json(
      { message: "Unable to load enquiries." },
      { status: 500 }
    );
  }
}
