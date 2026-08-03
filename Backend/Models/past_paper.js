import mongoose, { Model } from "mongoose";

const past_paper_schemea = mongoose.Schema({
    subject: { type: String, required: true },
    code: { type: String, required: true },
    discipline: { type: String, required: true },
    semester: { type: String, required: true },
    year: { type: String, required: true },
    type: { type: String, required: true },
    paperImage: { type: String, required: true },
    paper_public_id: { type: String, required: true },
    agreement: { type: Boolean, required: true },
    contributor: { type: String, required: true },
    contributor_id: { type: String, required: true },
    teacher: { type: String, required: true },
    status: { type: String, enum: ["published", "rejected", "pending"], default: "pending", required: true }
});


export const Past_paper_model = mongoose.model("past_paper", past_paper_schemea);