import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAssessment extends Document {
  fullName: string;
  email: string;
  phoneNumber: string;
  degreeLevel: string;
  studyDestination: string;
  courseInterest?: string;
  targetUni?: string;
  status: "Pending" | "Contacted" | "Approved" | "Rejected";
  notes?: string;
  referredBy?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const AssessmentSchema: Schema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    degreeLevel: { type: String, required: true, trim: true },
    studyDestination: { type: String, required: true, trim: true },
    courseInterest: { type: String, trim: true },
    targetUni: { type: String, trim: true },
    status: { 
      type: String, 
      enum: ["Pending", "Contacted", "Approved", "Rejected"], 
      default: "Pending" 
    },
    notes: { type: String, default: "" },
    referredBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
  },
  {
    timestamps: true,
  }
);

const Assessment: Model<IAssessment> =
  mongoose.models.Assessment || mongoose.model<IAssessment>("Assessment", AssessmentSchema);

export default Assessment;
