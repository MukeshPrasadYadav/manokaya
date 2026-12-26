
"use client";

import { useState } from "react";
import { useFormik } from "formik";
import { z } from "zod";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters"),

  phone: z
    .string()
    .min(1, "Contact number is required")
    .refine(
      (value) => isValidPhoneNumber(value),
      "Please enter a valid international phone number"
    ),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),

  city: z
    .string()
    .trim()
    .max(120, "City must be 120 characters or fewer")
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2000 characters or fewer")
    .optional()
    .or(z.literal("")),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const initialValues: EnquiryValues = {
  name: "",
  phone: "",
  email: "",
  city: "",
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

        if (!errors[field]) {
          errors[field] = issue.message;
        }
      });

      return errors;
    },

    onSubmit: async (values, { resetForm }) => {
      try {
        setSubmitted(false);

        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          throw new Error(
            data?.message || "Failed to submit enquiry"
          );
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

  const inputClass = `
    w-full rounded-lg
    border border-border
    bg-surface
    px-4 py-3
    text-sm text-text
    outline-none
    transition-all duration-200
    placeholder:text-text-muted
    focus:border-primary
    focus:ring-2 focus:ring-primary/10
  `;

  const labelClass =
    "mb-2 block text-sm font-medium text-text";

  const errorClass =
    "mt-1.5 text-xs font-medium text-red-600";

  return (
    <section
      id="contact-details"
      className="
        w-full scroll-mt-24
        bg-background
        px-4 py-16
        sm:px-6 sm:py-20
      "
    >
      <div className="mx-auto w-full max-w-2xl">

        {/* Form Heading */}
        <div className="mb-8 text-center">
          <span className="
            mb-3 inline-block
            text-xs font-semibold uppercase
            tracking-[0.2em] text-primary
          ">
            Get in Touch
          </span>

          <h2 className="
            font-serif text-3xl font-medium
            leading-tight text-text
            sm:text-4xl
          ">
            Begin Your Journey
          </h2>

          <p className="
            mx-auto mt-3 max-w-lg
            text-sm leading-7
            text-text-secondary sm:text-base
          ">
            Have questions about our programmes or therapies?
            Share your details and our team will get in touch
            with you.
          </p>
        </div>

        {/* Enquiry Form Card */}
        <div className="
          rounded-2xl
          border border-border-light
          bg-surface
          p-5
          shadow-sm
          sm:p-8
          md:p-10
        ">

          <div className="mb-7">
            <h3 className="
              font-serif text-2xl font-medium text-text
            ">
              Enquiry Form
            </h3>

            <p className="mt-2 text-sm text-text-secondary">
              Fields marked with * are required.
            </p>
          </div>

          {/* Success Message */}
          {submitted && (
            <div
              role="status"
              className="
                mb-6 rounded-xl
                border border-primary/20
                bg-background-soft
                p-4 text-sm leading-6 text-primary
              "
            >
              Thank you! Your enquiry has been submitted
              successfully. Our team will contact you soon.
            </div>
          )}

          <form
            onSubmit={formik.handleSubmit}
            className="space-y-5"
          >

            {/* Full Name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name <span className="text-accent">*</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                className={inputClass}
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.name && formik.errors.name && (
                <p className={errorClass}>
                  {formik.errors.name}
                </p>
              )}
            </div>

            {/* International Phone */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                Contact Number <span className="text-accent">*</span>
              </label>

              <PhoneInput
                international
                defaultCountry="IN"
                countryCallingCodeEditable={false}
                value={formik.values.phone || undefined}
                onChange={(value) =>
                  formik.setFieldValue("phone", value || "")
                }
                onBlur={() =>
                  formik.setFieldTouched("phone", true)
                }
                placeholder="Enter your phone number"
                className="
                  international-phone-input
                  w-full rounded-lg
                  border border-border
                  bg-surface px-4 py-3
                  text-sm text-text
                  transition-all duration-200
                  focus-within:border-primary
                  focus-within:ring-2
                  focus-within:ring-primary/10
                "
              />

              {formik.touched.phone && formik.errors.phone && (
                <p className={errorClass}>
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
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.email && formik.errors.email && (
                <p className={errorClass}>
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className={labelClass}>
                City / Location
                <span className="
                  ml-1 text-xs font-normal text-text-muted
                ">
                  (Optional)
                </span>
              </label>

              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                placeholder="Enter your city or location"
                className={inputClass}
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.city && formik.errors.city && (
                <p className={errorClass}>
                  {formik.errors.city}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className={labelClass}>
                Your Message
                <span className="
                  ml-1 text-xs font-normal text-text-muted
                ">
                  (Optional)
                </span>
              </label>

              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us how we can help you..."
                className={`${inputClass} resize-y`}
                value={formik.values.message}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              {formik.touched.message && formik.errors.message && (
                <p className={errorClass}>
                  {formik.errors.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="
                flex w-full items-center justify-center
                rounded-lg
                bg-primary-dark
                px-6 py-4
                text-sm font-semibold uppercase
                tracking-wider text-white
                shadow-sm
                transition-all duration-300
                hover:bg-primary
                active:scale-[0.99]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {formik.isSubmitting
                ? "Submitting..."
                : "Submit Enquiry"}
            </button>

            {/* Privacy Note */}
            <p className="
              text-center text-xs
              leading-6 text-text-muted
            ">
              Your contact details will be kept confidential
              and used only to respond to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
