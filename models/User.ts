// models/User.ts

import mongoose, { Schema, Document } from "mongoose";

export enum Role {
  USER = 0,
  ADMIN = 1,
}



export interface IUser extends Document {
  name: string;
  number: string;
  email?: string;
  password: string;
  role: Role;
  courses : string[]
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    number: {
      type: String,
      required: true,
      maxLength: 10,
      minLength: 10,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: Number,
      enum: [Role.USER, Role.ADMIN],
      default: Role.USER,
    },
    courses: {
  type: [String],
  default: [],
  },
  
  },
  {
    timestamps: true,
  }
);

const User =
  mongoose.models.User ||
  mongoose.model<IUser>("User", UserSchema);

export default User;