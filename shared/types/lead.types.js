"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeadCreateSchema = exports.TravelFieldsSchema = exports.PhoneSchema = void 0;
const zod_1 = require("zod");
exports.PhoneSchema = zod_1.z.string().regex(/^\+?[1-9]\d{7,14}$/, "invalid phone number");
exports.TravelFieldsSchema = zod_1.z.object({
    destination: zod_1.z.string().nullable(),
    departureCity: zod_1.z.string().nullable(),
    travelDate: zod_1.z.string().nullable(),
    travellers: zod_1.z.number().int().positive().nullable(),
    budget: zod_1.z.string().nullable(),
    duration: zod_1.z.string().nullable(),
    tripType: zod_1.z.string().nullable(),
    specialRequirements: zod_1.z.string().nullable(),
});
exports.LeadCreateSchema = zod_1.z.object({
    conversationId: zod_1.z.string(),
    customer: zod_1.z.object({
        name: zod_1.z.string().min(2),
        phone: exports.PhoneSchema,
        email: zod_1.z.string().email().nullable()
    }),
    travel: exports.TravelFieldsSchema,
    qualification: zod_1.z.object({
        leadScore: zod_1.z.number().min(0).max(100),
        confidence: zod_1.z.enum(["Low", "Medium", "High"]),
        reason: zod_1.z.string(),
        summary: zod_1.z.string(),
    }),
});
