// app/api/contact/route.ts

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcrypt";

import { connectDB } from "@/lib/db";
import Enquiry from "@/models/Enquiry";
import User, { Role } from "@/models/User";

const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email().transform((v) => v.toLowerCase()),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/),
  message: z.string().trim(),
  course: z.string().trim(),
  city: z.string().trim(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    // Validate request
    if (!result.success) {
      return NextResponse.json(
        { message: "Please provide valid contact details." },
        { status: 400 }
      );
    }

    await connectDB();

    const { name, email, phone, message, course, city } = result.data;

    // Find existing user by email or phone
    const [emailUser, numberUser] = await Promise.all([
      User.findOne({ email }),
      User.findOne({ number: phone }),
    ]);

    // Prevent linking an email and phone belonging to different accounts
    if (
      emailUser &&
      numberUser &&
      emailUser._id.toString() !== numberUser._id.toString()
    ) {
      return NextResponse.json(
        {
          message:
            "This email and phone number are associated with different accounts.",
        },
        { status: 409 }
      );
    }

    // Create account if user doesn't exist
    if (!emailUser && !numberUser) {
      // Initial password = user's phone number
      ;
      const hashedPassword = await bcrypt.hash(phone,12);

      await User.create({
        name,
        number: phone,
        email,
        password: hashedPassword,
        role: Role.USER,
        courses: course ? [course] : [],
      });
    }

    // Save enquiry
    await Enquiry.create({
      name,
      email,
      phone,
      message,
      course,
      city,
    });

    return NextResponse.json(
      {
        message: "Your enquiry has been submitted successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);

    return NextResponse.json(
      {
        message: "Unable to submit your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
