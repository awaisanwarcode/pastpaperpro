import JWT from "jsonwebtoken";
import cloudinary from "../Config/cloudinary.js";
import streamifier from "streamifier";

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

// ===============================
// Send Success Response
// ===============================
export const Send_Success_Res = async (name, email, id, role, tempCollection, res) => {
    try {
        await tempCollection.deleteOne({ email, name });

        let token = generateToken({
            name,
            email,
            role,
            id,
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            path: "/",
            maxAge: 60 * 60 * 1000
        });

        return res.json({ success: true, message: "Account created successfully.", role });
    } catch (error) {
        return res.json({ success: false, message: "something went wrong, try again." });
    }
}

// ===============================
// File uploading (images / PDF)
// ===============================
export const uploadBuffer = (buffer, folder) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: folder,
                resource_type: "auto"
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve(result);
            }
        );
        streamifier.createReadStream(buffer).pipe(stream);
    });
};
