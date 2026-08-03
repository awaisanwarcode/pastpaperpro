import mongoose, { Model } from "mongoose";


const tempUsersSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    accountType: { type: String, required: true, enum: ["free", "premium"], default: "free" },
    role: { type: String, required: true, enum: ["student", "contributor"], default: "contributor" },
    previews: { type: String, default: "0" },
    previewedPapers: [],
    accountVerified: { type: Boolean, default: false },
    paymentProofPublic_id: { type: String, default: null },
    paymentProofUrl: { type: String, default: null },
    contributions: { type: Array, default: null },
    otp: { type: String, required: true },
    createdAt: { type: Date, expires: 6000, default: Date.now }
})

const usersSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    accountType: { type: String, required: true, enum: ["free", "premium"], default: "free" },
    role: { type: String, required: true, enum: ["student", "contributor", "superadmin"], default: "student" },
    previews: { type: String, default: "0" },
    previewedPapers: [],
    planExpiry: { type: Date, default: null },
    accountVerified: { type: String, enum: ["verified", "un-verified", "pending"], default: "pending" },
    paymentProofPublic_id: { type: String, default: null },
    paymentProofUrl: { type: String, default: null },
    contributions: []
});


export const Temp_Users = mongoose.model("Temp_Users", tempUsersSchema);
export const Users = mongoose.model("Users", usersSchema); 