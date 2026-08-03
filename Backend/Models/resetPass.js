import mongoose from "mongoose";


const Reset_Pass_Schema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },

    otp: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now,
        expires: 600
    }
});

export const ResetPassModel = mongoose.model("Reset_Password", Reset_Pass_Schema);