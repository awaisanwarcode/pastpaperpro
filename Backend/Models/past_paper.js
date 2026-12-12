import mongoose from "mongoose";

const past_paper_schemea = mongoose.Schema({
    subject: { type: String, required: true },
    code: { type: String, required: true },
    discipline: { type: String, required: true },
    semester: { type: String, required: true },
    year: { type: String, required: true },
    type: { type: String, required: true },
    paperImage: { type: String },
    paper_public_id: { type: String },
    paperImages: { type: [String], default: [] },
    paper_public_ids: { type: [String], default: [] },
    paperFileType: { type: String, enum: ["image", "pdf"], default: "image" },
    agreement: { type: Boolean, required: true },
    contributor: { type: String, required: true },
    contributor_id: { type: String, required: true },
    teacher: { type: String, required: true }
});


export const Past_paper_model = mongoose.model("past_paper", past_paper_schemea);
