import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IConversation extends Document {
  _id: Types.ObjectId;
  status: "active" | "abandoned" | "qualified" | "closed";
  messages: { role: "user" | "assistant"; content: string; timestamp: Date }[];
  fieldState: {
    destination: string | null;
    departureCity: string | null;
    travelDate: string | null;
    travellers: number | null;
    budget: string | null;
    duration: string | null;
    tripType: string | null;
    specialRequirements: string | null;
    name: string | null;
    phone: string | null;
    phoneRaw: string | null;
    email: string | null;
  };
  scoreState: {
    leadScore: number;
    confidence: "Low" | "Medium" | "High";
    reason: string;
    summary: string;
    readyToStore: boolean;
    missingFields: string[];
  };
  createdAt: Date;
  updatedAt: Date;
  lastActivityAt: Date;
}

const MessageSchema = new Schema({
  role: { type: String, enum: ["user", "assistant"], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
}, { _id: false });

const FieldStateSchema = new Schema({
  destination: { type: String, default: null },
  departureCity: { type: String, default: null },
  travelDate: { type: String, default: null },
  travellers: { type: Number, default: null },
  budget: { type: String, default: null },
  duration: { type: String, default: null },
  tripType: { type: String, default: null },
  specialRequirements: { type: String, default: null },
  name: { type: String, default: null },
  phone: { type: String, default: null },
  phoneRaw: { type: String, default: null },
  email: { type: String, default: null },
}, { _id: false });

const ScoreStateSchema = new Schema({
  leadScore: { type: Number, default: 0 },
  confidence: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
  reason: { type: String, default: "" },
  summary: { type: String, default: "" },
  readyToStore: { type: Boolean, default: false },
  missingFields: { type: [String], default: [] }
}, { _id: false });

const ConversationSchema = new Schema<IConversation>({
  status: { type: String, enum: ["active", "abandoned", "qualified", "closed"], default: "active" },
  messages: { type: [MessageSchema], default: [] },
  fieldState: { type: FieldStateSchema, default: () => ({}) },
  scoreState: { type: ScoreStateSchema, default: () => ({}) },
  lastActivityAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Indexes per A3
ConversationSchema.index({ status: 1 });
ConversationSchema.index({ lastActivityAt: 1 });
ConversationSchema.index({ updatedAt: -1 });

export const ConversationModel = mongoose.model<IConversation>('Conversation', ConversationSchema);
