// models/Enquiry.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IEnquiry extends Document {
  name: string;
  email: string;
  phone: string;
  course: "manokaaya" | "kumbhak";
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    course: {
      type: String,
      required: true,
      enum: ["manokaaya", "kumbhak"],
    },
  },
  { timestamps: true }
);

const Enquiry =
  mongoose.models.Enquiry ||
  mongoose.model<IEnquiry>("Enquiry", EnquirySchema);

export default Enquiry;
