import JWT from "jsonwebtoken";
import cloudinary from "../Config/cloudinary.js";
import streamifier from "streamifier";
import axios from "axios";

const JWTKey = process.env.JWTKEY;

// ===============================
// Generate JWT Token
// ===============================
export const generateToken = (payLoad) => {
    return JWT.sign(payLoad, JWTKey, { expiresIn: 60 * 60 * 60 });
}

// ===============================
// Decode JWT Token
// ===============================
export const decodeToken = (token) => {
    try {
        let decoded = JWT.verify(token, JWTKey);
        return decoded;
    } catch (error) {
        return null;
    }
}

// ==================================
// Premium Account Creation Handling
// ==================================
export const Create_Premium_Account = async (req, res, collection, tempCollData, hashPass) => {
    try {

        let {
            name,
            email,
            password,
            confirmPassword
        } = req.body;

        if (req.file) {
            const stream = cloudinary.uploader.upload_stream({
                folder: "paymentScreenShots"
            }, async (error, result) => {
                if (error) {
                    console.log("Error uploading image to Cloudinary:", error);
                    return res.json({
                        success: false,
                        message: "Error uploading image."
                    });
                }

                let expiry = new Date();
                expiry.setFullYear(expiry.getFullYear() + 1);

                let inserted_user = await collection.create({
                    name,
                    email,
                    password: hashPass,
                    accountType: tempCollData.accountType,
                    role: tempCollData.role,
                    paymentProofPublic_id: (result.public_id) ? result.public_id : null,
                    paymentProofUrl: (result.secure_url) ? result.secure_url : null,
                    contributions: tempCollData.role === "student" ? null : [],
                    previews: "unlimited",
                    planExpiry: expiry
                });


                // ==========================================
                // Calling final response sending funcation
                // ==========================================
                await Send_Success_Res(name, email, inserted_user._id, tempCollData.role, tempCollData.accountType, tempCollData, res);

            });

            streamifier.createReadStream(req.file.buffer).pipe(stream);

        }
    } catch (error) {
        console.log("Error is in the 'Create_Premium_Account' controller that is : ", error);
        return res.json({ success: false, message: "something went wrong, try again." });
    }
}

// ===============================
// Send Success Response
// ===============================
export const Send_Success_Res = async (name, email, id, role, accountType, tempCollection, res) => {
    try {
        await tempCollection.deleteOne({ email, name });

        let token = generateToken({
            name,
            email,
            role,
            id,
            accountType,
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            path: "/",
            maxAge: 60 * 60 * 1000
        });

        return res.json({ success: true, message: "Account submitted successfully. It is now under review." });
    } catch (error) {
        return res.json({ success: false, message: "something went wrong, try again." });
    }
}

// ===============================
// Image uploading
// ===============================
export const uploadImage = (req, folder) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: folder
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve(result);
            }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
    });
};