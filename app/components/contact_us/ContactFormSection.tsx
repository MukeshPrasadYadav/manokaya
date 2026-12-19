// app/components/contact_us/ContactFormSection.tsx


"use client";

import { useState } from "react";
import { useFormik } from "formik";
import { z } from "zod";

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  course: z
    .string()
    .min(1, "Please select a course")
    .refine(
      (value) => ["manokaaya", "kumbhak"].includes(value),
      "Please select a valid course"
    ),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const initialValues: EnquiryValues = {
  name: "",
  email: "",
  phone: "",
  course: "",
};

export default function ContactUsForm(){
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik<EnquiryValues>({
    initialValues,

    validate: (values) => {
      const result = enquirySchema.safeParse(values);

      if (result.success) return {};

      const errors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        errors[field] = issue.message;
      });

      return errors;
    },

    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          throw new Error(data?.message || "Failed to submit enquiry");
        }

        setSubmitted(true);
        resetForm();
      } catch (error) {
        console.error(error);
        alert(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      }
    },
  });

  const inputClass =
    "w-full rounded-md border border-border bg-surface px-4 py-3 text-text outline-none transition-all placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-text";

  return (
    <section id="contact-details" className="w-full bg-background px-4 py-12 sm:px-6 md:py-16 scroll-mt-24">
      <div className="mx-auto w-full max-w-xl">

        <div className="mb-8 text-center">
          <span className="mb-3 inline-block text-label font-semibold uppercase tracking-[0.2em] text-primary">
            Get Started
          </span>

          <h2 className="text-2xl font-semibold text-text sm:text-3xl">
            Begin Your Journey
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            Share your details and our team will get in touch with you.
          </p>
        </div>

        <div className="rounded-xl border border-border-light bg-surface p-5 shadow-md sm:p-8">

          {submitted && (
            <div className="mb-6 rounded-md bg-background-soft p-4 text-sm text-primary">
              Your enquiry has been submitted successfully!
            </div>
          )}

          <form onSubmit={formik.handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name <span className="text-accent">*</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                className={inputClass}
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.name && formik.errors.name && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className={inputClass}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.email && formik.errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number <span className="text-accent">*</span>
              </label>

              <div className="flex">
                <span className="flex items-center rounded-l-md border border-r-0 border-border bg-background-soft px-3 text-sm text-text-secondary">
                  +91
                </span>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="Enter 10-digit number"
                  className="w-full min-w-0 rounded-r-md border border-border bg-surface px-4 py-3 text-text outline-none transition-all placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>

              {formik.touched.phone && formik.errors.phone && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.phone}
                </p>
              )}
            </div>

            {/* Course */}
            <div>
              <label htmlFor="course" className={labelClass}>
                Select Course <span className="text-accent">*</span>
              </label>

              <select
                id="course"
                name="course"
                className={`${inputClass} cursor-pointer`}
                value={formik.values.course}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">Choose a course</option>
                <option value="manokaaya">Manokaaya</option>
                <option value="kumbhak">Kumbhak</option>
              </select>

              {formik.touched.course && formik.errors.course && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.course}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="btn-primary w-full cursor-pointer px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formik.isSubmitting ? "Submitting..." : "Submit Enquiry"}
            </button>

            <p className="text-center text-xs text-text-muted">
              Your information will only be used to contact you regarding your enquiry.
            </p>

          </form>
        </div>
      </div>
    </section>
  );
}