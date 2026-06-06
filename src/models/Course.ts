import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICourse extends Document {
  title: string;
  level: string; // "Bachelor's" | "Master's" | "PhD / Doctorate"
  duration: string;
  tuition: string;
  university: string;
  country: string;
  dept: string; // "Medicine & Health" | "Engineering & Tech" | "Computing & IT" | "Business & Finance"
  description: string;
  requirements: string[];
  intakes: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema: Schema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    level: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    tuition: { type: String, required: true, trim: true },
    university: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    dept: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    requirements: { type: [String], default: [] },
    intakes: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);

export default Course;
