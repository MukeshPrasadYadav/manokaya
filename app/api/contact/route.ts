// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Enquiry from "@/models/Enquiry";

const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/),
  course: z.enum(["manokaaya", "kumbhak"]),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Please provide valid contact details." },
        { status: 400 }
      );
    }

    await connectDB();
    await Enquiry.create(result.data);

    return NextResponse.json(
      { message: "Your enquiry has been submitted successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { message: "Unable to submit your enquiry. Please try again." },
      { status: 500 }
    );
  }
}
