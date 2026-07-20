import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ILead extends Document {
  _id: Types.ObjectId;
  conversationId: string;
  customer: { name: string; phone: string; email: string | null };
  travel: {
    destination: string | null;
    departureCity: string | null;
    travelDate: string | null;
    travellers: number | null;
    budget: string | null;
    duration: string | null;
    tripType: string | null;
    specialRequirements: string | null;
  };
  qualification: {
    leadScore: number;
    confidence: "Low" | "Medium" | "High";
    reason: string;
    summary: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>({
  conversationId: { type: String, required: true, unique: true },
  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: null }
  },
  travel: {
    destination: { type: String, default: null },
    departureCity: { type: String, default: null },
    travelDate: { type: String, default: null },
    travellers: { type: Number, default: null },
    budget: { type: String, default: null },
    duration: { type: String, default: null },
    tripType: { type: String, default: null },
    specialRequirements: { type: String, default: null },
  },
  qualification: {
    leadScore: { type: Number, required: true },
    confidence: { type: String, enum: ["Low", "Medium", "High"], required: true },
    reason: { type: String, required: true },
    summary: { type: String, required: true }
  }
}, { timestamps: true });

// Indexes per A3
LeadSchema.index({ "customer.phone": 1 });
LeadSchema.index({ "qualification.leadScore": -1 });
LeadSchema.index({ createdAt: -1 });

export const LeadModel = mongoose.model<ILead>('Lead', LeadSchema);
