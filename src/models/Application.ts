import mongoose, { Schema, Document, Model } from "mongoose";

export interface IApplication extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  status: "Applied" | "Documents Review" | "Interview Scheduled" | "Visa Approved" | "Enrolled";
  notes?: string;
  referredBy?: mongoose.Types.ObjectId | null;
  documents: Array<{ name: string; url: string; uploadedAt: Date }>;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema: Schema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true },
    course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    status: {
      type: String,
      enum: ["Applied", "Documents Review", "Interview Scheduled", "Visa Approved", "Enrolled"],
      default: "Applied",
    },
    notes: { type: String, default: "" },
    referredBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    documents: [
      {
        name: { type: String, required: true },
        url: { type: String, required: true },
        uploadedAt: { type: Date, default: Date.now }
      }
    ]
  },
  {
    timestamps: true,
  }
);

const Application: Model<IApplication> =
  mongoose.models.Application || mongoose.model<IApplication>("Application", ApplicationSchema);

export default Application;
