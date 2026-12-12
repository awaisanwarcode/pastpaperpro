import mongoose from "mongoose";


const tempUsersSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, enum: ["student", "contributor"], default: "contributor" },
    contributions: { type: Array, default: null },
    otp: { type: String, required: true },
    createdAt: { type: Date, expires: 6000, default: Date.now }
})

const usersSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true, enum: ["student", "contributor", "superadmin"], default: "student" },
    accountVerified: { type: String, enum: ["verified", "un-verified"], default: "verified" },
    contributions: []
});


export const Temp_Users = mongoose.model("Temp_Users", tempUsersSchema);
export const Users = mongoose.model("Users", usersSchema); 
