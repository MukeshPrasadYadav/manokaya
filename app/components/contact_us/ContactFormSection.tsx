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

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),

  city: z.string().trim().optional().or(z.literal("")),

  course: z
    .string()
    .min(1, "Please select a course")
    .refine(
      (value) => ["Others", "kumbhak"].includes(value),
      "Please select a valid course"
    ),

  message: z.string().trim().optional().or(z.literal("")),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const initialValues: EnquiryValues = {
  name: "",
  phone: "",
  email: "",
  city: "",
  course: "",
  message: "",
};

export default function ContactUsForm() {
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
        alert(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      }
    },
  });

  const inputClass =
    "w-full rounded-md border border-border bg-surface px-4 py-3 text-text outline-none transition-all placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/10";

  const labelClass = "mb-2 block text-sm font-medium text-text";

  return (
    <section
      id="contact-details"
      className="w-full scroll-mt-24 bg-background px-4 py-16 sm:px-6 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="pt-2 lg:sticky lg:top-28">
          <span className="text-label font-semibold uppercase tracking-[0.2em] text-primary">
            Send Us an Enquiry
          </span>

          <h2 className="mt-4 font-serif text-section font-medium tracking-tight text-text">
            We&apos;re here to listen.
          </h2>

          <p className="mt-5 text-body text-text-secondary">
            Tell us a little about what you&apos;re looking for. Our team will
            get in touch to understand your enquiry and answer your initial
            questions.
          </p>

          <div className="mt-8 rounded-xl border border-border-light bg-background-soft p-5 sm:p-6">
            <p className="font-serif text-lg italic leading-relaxed text-primary-dark">
              A thoughtful first step can begin with a simple conversation.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Share only what you feel comfortable sharing. Our team will guide
              you through what comes next.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border-light bg-surface p-5 shadow-lg sm:p-8 lg:p-10">
          <h3 className="mb-6 font-serif text-2xl font-medium text-text">
            Enquiry Form
          </h3>

          {submitted && (
            <div
              role="status"
              className="mb-6 rounded-lg border border-primary/15 bg-background-soft p-4 text-sm text-primary"
            >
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

            {/* Phone */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                Contact Number <span className="text-accent">*</span>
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

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address <span className="text-accent">*</span>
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

            {/* City / Location */}
            <div>
              <label htmlFor="city" className={labelClass}>
                City / Location
              </label>

              <input
                id="city"
                name="city"
                type="text"
                placeholder="Enter your city or location"
                className={inputClass}
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.city && formik.errors.city && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.city}
                </p>
              )}
            </div>

            {/* Course */}
            <div>
              <label htmlFor="course" className={labelClass}>
                What would you like to enquire about?{" "}
                <span className="text-accent">*</span>
              </label>

              <select
                id="course"
                name="course"
                className={`${inputClass} cursor-pointer`}
                value={formik.values.course}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">Choose a course </option>
                <option value="kumbhak">Kumbhak</option>
                <option value="Others">Other</option>
                
              </select>

              {formik.touched.course && formik.errors.course && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.course}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className={labelClass}>
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Type your message here..."
                className={inputClass}
                value={formik.values.message}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.message && formik.errors.message && (
                <p className="mt-1 text-xs text-red-600">
                  {formik.errors.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="btn-primary w-full cursor-pointer px-6 py-4 text-sm font-semibold uppercase tracking-wider shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formik.isSubmitting ? "Submitting..." : "[SUBMIT ENQUIRY]"}
            </button>

            <p className="text-center text-xs italic text-text-muted">
              Your contact details will be kept confidential and used to respond
              to your enquiry.
            </p>
          </form>

          <div className="mt-8 border-t border-border-light pt-6">
            <h3 className="text-base font-semibold text-text">
              What Happens Next?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Our team will contact you to understand your enquiry and explain
              the Kumbhak Therapy approach and programme.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
