import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUniversity extends Document {
  name: string;
  slug: string;
  location: string;
  country: string;
  description: string;
  coursesCount: number;
  disciplines: string[];
  badgeColor?: string;
  tag?: string;
  tagBg?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UniversitySchema: Schema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    location: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    coursesCount: { type: Number, default: 0 },
    disciplines: { type: [String], default: [] },
    badgeColor: { type: String, default: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    tag: { type: String, default: "" },
    tagBg: { type: String, default: "#c4904a" },
  },
  {
    timestamps: true,
  }
);

const University: Model<IUniversity> =
  mongoose.models.University || mongoose.model<IUniversity>("University", UniversitySchema);

export default University;
