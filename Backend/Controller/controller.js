import mongoose from "mongoose";
import argon2 from "argon2";
import { Temp_Users, Users } from "../Models/users.js";
import { sendEmail } from "../Utils/sendEmail.js";
import { emailVerificationTemp } from "../Templates/emailVerificationtmp.js";
import { Create_Premium_Account, decodeToken, generateToken, Send_Success_Res, uploadImage } from "../HelperFuns/helper.js";
import cloudinary from "../Config/cloudinary.js";
import streamifier from "streamifier";
import { Past_paper_model } from "../Models/past_paper.js";
import { google } from "../Config/google.js";
import { decodeIdToken, generateCodeVerifier, generateState } from "arctic";
import { github } from "../Config/github.js";
import { resetPasswordTemplate } from "../Templates/forgetPassTemp.js";
import { ResetPassModel } from "../Models/resetPass.js";
import Groq from "groq-sdk"
import { changeAccountTypeEmail } from "../Templates/accountChange.js";
import { paperRejectionTemp } from "../Templates/paperRejection.js";
import { accountRequestRejectionEmail } from "../Templates/accountRequestRejection.js";
import { contactUsEmail } from "../Templates/contactUsEmail.js";
import { accountCreationSuccessEmail } from "../Templates/accountCreationSuccessEmail.js";
import { paperPublishedEmail } from "../Templates/paperPublishedEmail.js";

import dns from "dns";
import { accountDeletionTemp } from "../Templates/accountDeletionTemp.js";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
// =====================
// Database Connection
// =====================
const connectDb = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("Database connected successfully.");
    } catch (error) {
        console.log("Error =", error);
        process.exit(1);
    }
};

connectDb();

// ============================
// AI SET UP
// ============================
const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// ======================
// Register User
// ======================
export const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            confirmPassword,
            role,
            accountType,
        } = req.body;

        if (!name || !email || !password || !confirmPassword || !role || !accountType) {
            console.log(name, email, password, confirmPassword, role, accountType);
            return res.json({
                success: false,
                message: "Fill all the fields."
            });
        }

        if (password !== confirmPassword) {
            return res.json({
                success: false,
                message: "Confirm password should match the password."
            });
        }

        let personExists = await Users.findOne({ email });

        if (personExists) {
            return res.json({
                success: false,
                message: "Provided email is already registered, please login."
            });
        }

        const otp = Math.floor(100000 + Math.random() * 900000);

        let tempUser = await Temp_Users.findOne({ email });

        if (tempUser) {

            tempUser.otp = otp;
            tempUser.createdAt = new Date();

            await tempUser.save();

            await sendEmail({
                to: email,
                subject: "Email Verification",
                html: emailVerificationTemp(name, otp)
            });

            return res.json({
                success: true,
                message: "A new OTP has been sent to your email."
            });
        }

        const hashPass = await argon2.hash(password);

        await sendEmail({
            to: email,
            subject: "Email Verification",
            html: emailVerificationTemp(name, otp)
        });


        await Temp_Users.create({
            name,
            email,
            password: hashPass,
            accountType,
            role,
            otp
        });

        return res.json({
            success: true,
            message: "OTP sent to your email."
        });

    } catch (error) {

        console.log("Error =", error);

        return res.json({
            success: false,
            message: "Something went wrong."
        });
    }
};

// ==========================================
// Verify User Email (Registeration Process)
// ==========================================
export const verifyUserEmail = async (req, res) => {
    try {
        let {
            name,
            email,
            password,
            confirmPassword,
            role,
            accountType,
            otp
        } = req.body;

        if (!name || !email || !password || !confirmPassword || !role || !accountType) {
            return res.json({ success: false, message: "Fill all the fields." });
        }


        if (password != confirmPassword) {
            return res.json({ success: false, message: "Confirm password should match with the password." });
        }

        const hashPass = await argon2.hash(password);

        // =========================
        // USER CREATION IN DB 
        // =========================

        let tempUser = await Temp_Users.findOne({ name, email });

        if (!tempUser) {
            return res.json({ success: false, message: "First verify email" });
        }

        if (tempUser.otp === otp) {

            if (tempUser.accountType === "premium") {

                // ===============================================
                // USER CREATION IN DB WITH PREMIUM ACCOUNT TYPE 
                // ===============================================
                await Create_Premium_Account(req, res, Users, tempUser, hashPass);

            } else {

                // ===============================================
                // USER CREATION IN DB WITH FREE ACCOUNT TYPE 
                // ===============================================

                let inserted_user = await Users.create({
                    name,
                    email,
                    password: hashPass,
                    accountType: tempUser.accountType,
                    role: tempUser.role,
                    contributions: tempUser.role === "student" ? null : [],
                });
                await Send_Success_Res(name, email, inserted_user._id, tempUser.role, tempUser.accountType, Temp_Users, res);
            }

        } else {

            return res.json({
                success: false,
                message: "Invalid OTP."
            });

        }

    } catch (error) {
        console.log("Error = ", error);
        return res.json({ success: false, message: "something went wrong." });
    }
}

// ======================
// Login User
// ======================
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        let user = await Users.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User doesn't exists, register first." });
        }

        const userPass = user.password;
        const verified = await argon2.verify(userPass, password);
        if (!verified) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        const token = generateToken({ name: user.name, email, id: user._id, role: user.role, accountType: user.accountType });

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // process.env.NODE_ENV === "production"
            sameSite: "lax",
            maxAge: 1 * 60 * 60 * 1000
        });

        res.json({ success: true, url: (user.role === "superadmin") ? `${process.env.SUPER_ADMIN_ROUTE}` : null });

    } catch (error) {
        console.log("Error = ", error);
        res.json({ success: false, message: "something went wrong." });
    }
}

// ========================
// Is User Logged In
// ========================
export const isUserLoggedIn = (req, res) => {
    try {
        let user = req.user;
        if (!user) {
            return res.json({
                success: false
            });
        }
        return res.json({
            success: true
        });
    } catch (error) {
        console.log("Error = ", error);
        return res.json({
            success: false
        });
    }
}

// =====================
// Logout User
// =====================
export const logOut = (req, res) => {
    res.clearCookie("token");
    res.json({ success: true });
}

// =====================
// Upload Paper
// =====================
export const uploadPaper = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt, logIn first." });
        }

        let contributor = await Users.findOne({ _id: req.user.id, email: req.user.email, accountVerified: "verified" });
        if (!contributor) {
            return res.json({ success: false, message: "Invalid attempt." })
        }

        const contributor_id = contributor._id.toString();

        if (!req.file) {
            return res.json({ success: false, message: "Upload the paper picture." });
        }

        let {
            subject,
            code,
            discipline,
            semester,
            year,
            type,
            agreement,
            teacher
        } = req.body;

        if (
            !subject,
            !code,
            !discipline,
            !semester,
            !year,
            !type,
            !agreement,
            !teacher
        ) {
            return res.json({ success: false, message: "Fill all the fields." });
        }

        let paper = await Past_paper_model.findOne({ subject, code, semester, year, discipline });
        if (paper) {
            return res.json({ success: false, message: "Paper already uploaded" });
        }

        const stream = cloudinary.uploader.upload_stream({
            folder: "paper_images"
        }, async (error, result) => {
            if (error) {

                console.log("Error uploading image to Cloudinary:", error);

                return res.json({
                    success: false,
                    message: "Error uploading image."
                });
            }
            const paper = await Past_paper_model.create({
                code,
                subject,
                discipline,
                semester,
                year,
                type,
                paperImage: result.secure_url,
                paper_public_id: result.public_id,
                agreement,
                contributor: contributor.name,
                contributor_id,
                teacher
            });
            contributor?.contributions?.push(paper._id.toString());
            await contributor.save();
            res.json({ success: true, message: "Paper uploaded successfully. It is now under review." })
        });

        streamifier.createReadStream(req.file.buffer).pipe(stream);
    } catch (err) {
        res.json({ success: false, message: "something went wrong." });
    }
}

// ================================================================
// Verify that Contributor access to contribute page not "User".
// ================================================================
export const verifyContributorAccess = async (req, res) => {
    try {
        if (req.user) {
            if (!["contributor", "superadmin"].includes(req.user.role)) {
                return res.json({
                    success: false,
                    message: "Only Authorized personnel can access to contribute page."
                });
            }
            let contributor = await Users.findOne({ _id: req.user.id, email: req.user.email, accountVerified: "verified" });
            if (contributor) {
                return res.json({ success: true, contributor_name: contributor.name });
            } else {
                return res.json({ success: false, message: "Access denied. This feature is available only to verified contributor accounts." });
            }
        } else {
            res.json({ success: false, message: "Unauthorized attempt" });
        }

    } catch (error) {
        res.json({ success: false, message: "something went wrong." });
    }
}

// =====================
// Getting all papers
// =====================
export const getPastpapers = async (req, res) => {
    try {
        let past_papers = await Past_paper_model.find({ status: "published" });
        res.json({ success: true, data: past_papers });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "something went wrong." });
    }
}

// ===========================================
// Getting specific paper to view(preview)
// ===========================================
export const getPaper = async (req, res) => {
    try {
        const { id } = req.body;

        if (!req.user || !id) {
            return res.json({
                success: false,
                message: "Invalid request."
            });
        }

        const user = await Users.findById(req.user.id);

        if (!user) {
            return res.json({
                success: false,
                message: "User doesn't exist."
            });
        }

        if (user.accountVerified !== "verified") {
            return res.json({
                success: false,
                message:
                    user.accountVerified === "pending"
                        ? "Please wait for your account to be verified."
                        : "Only verified users can preview papers."
            });
        }

        if (
            user.accountType === "free" &&
            Number(user.previews) + 1 > 10
        ) {
            return res.json({
                success: false,
                message:
                    "Upgrade to a verified Premium account to preview unlimited papers."
            });
        }

        const paper = await Past_paper_model.findById(id);

        if (!paper) {
            return res.json({
                success: false,
                message: "Paper doesn't exist."
            });
        }

        if (
            user.accountType === "premium" &&
            user.planExpiry &&
            new Date() > new Date(user.planExpiry)
        ) {
            return res.json({
                success: false,
                message:
                    "Your premium plan has expired. Please renew your premium plan to continue viewing papers."
            });
        }

        if (
            user.role === "contributor" &&
            user.contributions?.includes(paper._id.toString())
        ) {
            return res.json({
                success: true,
                img: paper.paperImage
            });
        }

        if (user.previews === "unlimited") {
            return res.json({
                success: true,
                img: paper.paperImage
            });
        }

        if (user.previewedPapers?.includes(paper._id.toString())) {
            return res.json({
                success: true,
                img: paper.paperImage
            });
        }

        user.previewedPapers?.push(paper._id.toString());
        user.previews = Number(user.previews) + 1;

        await user.save();

        return res.json({
            success: true,
            img: paper.paperImage
        });

    } catch (error) {
        console.log("Error in viewPaper =", error);

        return res.json({
            success: false,
            message: "Something went wrong."
        });
    }
};

// ========================
// Google login
// ========================
export const googleLogin = (req, res) => {
    let state = generateState();
    let code_verifier = generateCodeVerifier();

    res.cookie("google_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 10 * 60 * 1000
    });

    res.cookie("google_code_verifier", code_verifier, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 10 * 60 * 1000
    })

    const url = google.createAuthorizationURL(
        state,
        code_verifier,
        ["openid", "profile", "email"]
    );

    return res.redirect(url.toString());
}

// ========================
// Google Call Back
// ========================
export const googleCallback = async (req, res) => {
    let state = req.query.state;
    let code = req.query.code;

    let storedState = req.cookies.google_state;
    let codeVerifier = req.cookies.google_code_verifier;

    if (
        !code ||
        !state ||
        !codeVerifier ||
        !storedState
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid OAuth request."
        });
    }

    if (state !== storedState) {
        return res.status(400).json({
            success: false,
            message: "OAuth state mismatch."
        });
    }

    let token;

    try {
        token = await google.validateAuthorizationCode(code, codeVerifier);
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid login attempt."
        });
    }

    const claim = decodeIdToken(token.idToken());
    const { sub: googleUserId, name, email } = claim;


    let user = await Users.findOne({ email });

    if (!user) {
        return res.redirect(`${process.env.FRONTEND_URL}/auth/register?name=${name}&email=${email}`);
    }
    const authToken = generateToken({ name: user.name, email, id: user._id, role: user.role, accountType: user.accountType });
    res.clearCookie("google_state");
    res.clearCookie("google_code_verifier");

    res.cookie("token", authToken, {
        httpOnly: true,
        secure: false, // process.env.NODE_ENV === "production"
        sameSite: "lax",
        maxAge: 1 * 60 * 60 * 1000
    });
    return res.redirect(`${process.env.FRONTEND_URL}/`);
}

// ========================
// Github login
// ========================
export const githubLogin = (req, res) => {
    let state = generateState();

    res.cookie("github_state", state, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 10 * 60 * 1000
    });

    const url = github.createAuthorizationURL(state, ["user:email"]);

    return res.redirect(url.toString());
}

// ========================
// Github Call Back
// ========================
export const githubCallback = async (req, res) => {
    let { state, code } = req.query;
    let storedState = req.cookies.github_state;
    if (!state || !code || state !== storedState) {
        return res.status(400).json({
            success: false,
            message: "Invalid OAuth request. 1"
        });
    }

    let token;
    try {
        token = github.validateAuthorizationCode(code);
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid login attempt.2"
        });
    }

    const githubUserRes = await fetch("https://api.github.com/user", {
        headers: {
            Authorization: `Bearer ${(await token).accessToken()}`
        }
    });

    if (!githubUserRes.ok) {
        return res.status(400).json({
            success: false,
            message: "Invalid OAuth request.3"
        });
    }

    let githubUser = await githubUserRes.json();
    let { id: githubUserId, name } = githubUser;

    const githubEmailRes = await fetch("https://api.github.com/user/emails", {
        headers: {
            Authorization: `Bearer ${(await token).accessToken()}`
        }
    });

    if (!githubEmailRes.ok) {
        return res.status(400).json({
            success: false,
            message: "Invalid OAuth request.4"
        });
    }

    const emails = await githubEmailRes.json();
    const email = emails.filter((e) => e.primary)[0].email;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Invalid OAuth request.5"
        });
    }

    let user = await Users.findOne({ email });

    if (!name) {
        name = `${login} (complete your GitHub profile)`;
    }

    if (!user) {
        return res.redirect(`${process.env.FRONTEND_URL}/auth/register?name=${name}&email=${email}`);
    }

    const authToken = generateToken({ name: user.name, email, id: user._id, role: user.role, accountType: user.accountType });

    res.clearCookie("github_state");

    res.cookie("token", authToken, {
        httpOnly: true,
        secure: false, // process.env.NODE_ENV === "production"
        sameSite: "lax",
        maxAge: 1 * 60 * 60 * 1000
    });

    return res.redirect(`${process.env.FRONTEND_URL}/`);
}

// ========================
// Forget Password
// ========================
export const forgetPassword = async (req, res) => {
    try {
        let { email } = req.body;
        if (!email) {
            res.json({
                success: false,
                message: "Please provide the registered email."
            })
        }

        let user = await Users.findOne({ email });

        if (!user) {
            res.json({
                success: false,
                message: "Provided Email is not registered."
            });
        }

        const otp = Math.floor(100000 + Math.random() * 900000);

        await sendEmail({
            to: email,
            subject: "Reset Password",
            html: resetPasswordTemplate(user.name, otp)
        });

        ResetPassModel.create({
            email,
            otp
        });

        res.json({
            success: true
        })

    } catch (error) {
        res.json({
            success: false,
            message: "something went wrong."
        });
    }
}

// ========================
// Reset Pass
// ========================
export const ResetPass = async (req, res) => {
    try {
        let { email, password, confirmPassword, otp } = req.body;

        if (!email || !otp || !password || !confirmPassword) {
            return res.json({
                success: false,
                message: "Please fill all the fields."
            });
        }

        if (password !== confirmPassword) {
            return res.json({
                success: false,
                message: "Password and confirm password should match."
            });
        }

        let StoredData = await ResetPassModel.findOne({ email });

        if (!StoredData) {
            return res.json({
                success: false,
                message: "OTP is expired, try again."
            });
        }

        if (StoredData.otp !== otp) {
            return res.json({
                success: false,
                message: "Invalid OTP."
            });
        }

        await ResetPassModel.deleteOne({ email });

        let user = await Users.findOne({ email });

        if (!user) {
            res.json({
                success: false,
                message: "Provided Email is not registered."
            });
        }

        user.password = await argon2.hash(password);
        user.save();

        res.json({
            success: true
        })
    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: "something went wrong."
        });
    }
}

// ====================================
// Get Contributions of contributor
// ====================================
export const getContributions = async (req, res) => {
    try {
        if (!req.user) {
            res.json({
                success: false,
                message: "Please login first."
            });
        }

        let contributor = await Users.findOne({ _id: req.user.id, email: req.user.email, accountVerified: "verified" });

        if (!contributor) {
            res.json({
                success: false,
                message: "Invalid Attempt."
            });
        } else {
            let Papers = [];
            if (contributor?.contributions?.length > 0) {
                for (let i = 0; i < contributor.contributions.length; i++) {
                    let paper = await Past_paper_model.findById(contributor.contributions[i]);
                    if (paper) {
                        Papers.push(paper);
                    }
                }
            }

            res.json({
                success: true,
                Papers: (Papers[0]) ? Papers : null
            });
        }

    } catch (error) {
        console.log("Err = ", error);
        res.json({
            success: false,
            message: "something went wrong."
        });
    }
}

// ==========================================
// Delete Contributions of contributor
// ==========================================
export const delContribution = async (req, res) => {
    try {
        if (!req.user) {
            res.json({
                success: false,
                message: "Please login first."
            });
        }

        let { paper_id, contributor_id } = req.body;


        if (!paper_id || !contributor_id) {
            res.json({
                success: false,
                message: "Invalid attempt."
            });
        }

        let paper = await Past_paper_model.findById(paper_id);

        await cloudinary.uploader.destroy(paper.paper_public_id);

        await Past_paper_model.deleteOne({ _id: paper_id });
        const contributor = await Users.findById(contributor_id);
        contributor.contributions = contributor.contributions.filter(
            id => id.toString() !== paper_id.toString()
        );
        await contributor.save();

        res.json({
            success: true
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: "something went wrong."
        });
    }
}

// ==========================================
// Get Paper Details To Edit
// ==========================================
export const getPaperDetailsToEdit = async (req, res) => {
    try {
        let { id } = req.body;

        if (req.user && id) {
            let user = await Users.findById(req.user.id);
            if (!user) return res.json({ success: false, message: "User doesn't exist." });

            let paper = await Past_paper_model.findById(id);
            if (!paper) return res.json({ success: false, message: "Paper doesn't exist." });

            res.json({ success: true, paperData: paper });
        } else {
            console.log("Error = ")
            res.json({ success: false, message: "something went wrong." });
        }
    } catch (error) {
        console.log("Error in viewPaper = ", error);
        res.json({ success: false, message: "something went wrong." });
    }
}

// ==========================================
// Save Edited Paper
// ==========================================
export const saveEditedPaper = async (req, res) => {
    try {

        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt, logIn first." });
        }

        let contributor = await Users.findById(req.user.id);
        if (!contributor) {
            return res.json({ success: false, message: "Invalid attempt." })
        }

        let entitiesChanged = JSON.parse(req.body.entitiesChanged);

        let paper_public_id;
        let paperImage;
        let paper = await Past_paper_model.findById(req.body.id);
        if (entitiesChanged.includes("paperImage") && !req.file) {
            return res.json({ success: false, message: "Upload the paper picture." });
        }

        if (entitiesChanged.includes("paperImage") && req.file) {
            await cloudinary.uploader.destroy(paper.paper_public_id);

            let result = await uploadImage(req, "past-papers");
            paper_public_id = result.public_id;
            paperImage = result.url
        }

        entitiesChanged.map((e, i) => {
            if (e === "paperImage") {
                paper["paperImage"] = paperImage
                paper["paper_public_id"] = paper_public_id
            } else {
                paper[e] = req.body[e];
            }
        });
        paper.status = "pending";
        await paper.save();
        res.json({ success: true });
    } catch (err) {
        console.log(err);
        res.json({ success: false, message: "something went wrong." });
    }
}

// ==========================================
// Filtered Papers
// ==========================================
export const filteredPapers = async (req, res) => {
    try {

        const {
            discipline,
            semester,
            year,
            type
        } = req.body.filters;

        const query = {};

        if (discipline) {
            query.discipline = discipline;
        }

        if (semester) {
            query.semester = semester;
        }

        if (year) {
            query.year = year;
        }

        if (type) {
            query.type = type;
        }

        query.status = "published";

        const past_papers = await Past_paper_model.find(query);

        res.json({
            success: true,
            papers: past_papers
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Something went wrong."
        });

    }
};

// ==========================================
// Paper Download
// ==========================================
export const paperDownload = async (req, res) => {
    try {

        if (!req.user) {
            return res.json({
                success: false,
                message: "Please login first."
            });
        }

        let { paperId } = req.body;

        if (!paperId) {
            return res.json({
                success: false,
                message: "Paper not found."
            });
        }

        const user = await Users.findById(req.user.id)
            .select("accountType accountVerified planExpiry");

        if (!user) {
            return res.json({
                success: false,
                message: "User not found."
            });
        }

        if (user.accountVerified !== "verified") {
            return res.json({
                success: false,
                message: "Your account is awaiting approval. Please wait for administrator approval."
            });
        }

        if (user.accountType !== "premium") {
            return res.json({
                success: false,
                message: "Upgrade to a verified Premium account to download papers."
            });
        }

        if (user.planExpiry && new Date() > new Date(user.planExpiry)) {
            return res.json({
                success: false,
                message: "Your premium plan has expired."
            });
        }

        const paper = await Past_paper_model.findById(paperId)
            .select("paperImage");

        if (!paper) {
            return res.json({
                success: false,
                message: "Paper not found."
            });
        }

        const downloadUrl = paper.paperImage.replace(
            "/upload/",
            "/upload/fl_attachment/"
        );

        return res.json({
            success: true,
            url: downloadUrl
        });

    } catch (error) {

        res.json({
            success: false,
            message: "Something went wrong."
        });
    }
}

// =========================
// Verify AI Feature Access
// =========================
export const verifyAccessToAI = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({
                success: false,
                message: "Please login first."
            });
        } else {
            let user = await Users.findById(req.user.id).select("accountType planExpiry");
            if (!user) {
                return res.json({
                    success: false,
                    message: "User not found."
                });
            }
            if (user.accountType !== "premium") {
                return res.json({
                    success: false,
                    message: "Upgrade to a verified Premium account to access AI features."
                });
            }
            if (user.planExpiry && new Date() > new Date(user.planExpiry)) {
                return res.json({
                    success: false,
                    message: "Your premium plan has expired."
                });
            }
            res.json({
                success: true
            });
        }
    } catch (error) {
        res.json({
            success: false,
            message: "Something went wrong."
        });
    }
}

// ===========================
// Get AI Response
// ===========================
export const getAIResponse = async (req, res) => {
    try {
        if (!req.user) {
            res.json({ success: false, message: "Please login first." });
        }

        let user = await Users.findById(req.user.id).select("accountType planExpiry");

        if (!user) {
            return res.json({
                success: false,
                message: "User not found."
            });
        }

        if (user.accountType !== "premium") {
            return res.json({
                success: false,
                message: "Upgrade to a verified Premium account to access AI features."
            });
        }

        if (user.planExpiry && new Date() > new Date(user.planExpiry)) {
            return res.json({
                success: false,
                message: "Your premium plan has expired."
            });
        }

        let { message, id } = req.body;

        if (!message || !id) {
            return res.json({ success: false, message: "Invalid attempt." });
        }

        let paper = await Past_paper_model.findById(id);

        if (!paper) {
            return res.json({ success: false, message: "Invalid attempt." });
        }

        let paperSubject = paper.subject;
        const chatResponse = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "system",
                    content: `You are an expert tutor for university past papers.

                            Your goal is NOT to simply give the answer.

                            Instead:
                            - Explain every solution step by step.
                            - Teach the concepts involved.
                            - Explain why each step is performed.
                            - Keep the explanation simple and beginner-friendly.
                            - Use bullet points whenever helpful.
                            - If the student's question is incomplete or ambiguous, politely ask them to provide the complete question.
                            - Never hallucinate missing information.
                            - Format mathematical expressions clearly.
                            - Encourage learning instead of memorization.`
                },

                {
                    role: "user",
                    content: `Paper Subject: ${paperSubject}
                    Question:
                    ${message}
                    Please explain this question step by step in a way that helps the student understand the concept.`
                }
            ]
        });

        res.json({
            success: true,
            AiRes: chatResponse.choices[0].message.content
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Something went wrong." });
    }
}

// ============================================
// Get Account Details for change Account page
// ============================================
export const getAccountDetails = async (req, res) => {
    try {
        if (!req.user) {
            res.json({ success: false, message: "Invalid attempt, login first." });
        }
        let user = await Users.findById(req.user.id).select("-password");
        res.json({
            success: true,
            account_details: user
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Something went wrong." });
    }
}

// =========================================
// Email verification for account changing.
// =========================================
export const verifyEmailToChangeAccount = async (req, res) => {
    try {
        let {
            newRole,
            newAccountType,
        } = req.body.formData;

        if (!req.user) {
            return res.json({ success: false, message: "Invalid attempt, please login first." });
        }

        if (!newRole, !newAccountType) {
            return res.json({ success: false, message: "Fill the required fields." });
        }

        let user = await Users.findById(req.user.id);

        if (!user) {
            return res.json({ success: false, message: "User not found." });
        }

        if (user.accountType === newAccountType && user.role === newRole) {
            return res.json({ success: false, message: "You already have this account type and role." })
        }

        let OTP = Math.floor(100000 + Math.random() * 999999);

        await sendEmail({
            to: user.email,
            subject: "Change Account",
            html: changeAccountTypeEmail(user.name, OTP, newRole, newAccountType)
        });

        let OTPToken = generateToken({ OTP });

        res.cookie("AC_Token", OTPToken, {
            httpOnly: true,
            secure: false, // process.env.NODE_ENV === "production"
            sameSite: "lax",
            maxAge: 1 * 60 * 60 * 1000
        });
        res.json({ success: true });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Something went wrong." });
    }
}

// ==========================
// Account Change
// ==========================
export const ChangeAccountTypeCont = async (req, res) => {
    try {
        const {
            newRole,
            newAccountType,
            OTP
        } = req.body;

        if (!req.user) {
            return res.json({
                success: false,
                message: "Invalid attempt, please login first."
            });
        }

        if (!newRole || !newAccountType || !OTP) {
            return res.json({
                success: false,
                message: "Fill all required fields."
            });
        }

        const user = await Users.findById(req.user.id);

        if (!user) {
            return res.json({
                success: false,
                message: "User not found."
            });
        }

        if (newAccountType === "premium" && user.accountType === "free" && !req.file) {
            return res.json({
                success: false,
                message: "Upload payment proof."
            });
        }

        if (!req.cookies.AC_Token) {
            return res.json({
                success: false,
                message: "OTP expired."
            });
        }

        const otpVerified = decodeToken(req.cookies.AC_Token).OTP === Number(OTP);

        if (!otpVerified) {
            return res.json({
                success: false,
                message: "Invalid OTP."
            });
        }

        if (
            user.role === newRole &&
            user.accountType === newAccountType
        ) {
            return res.json({
                success: false,
                message: "No changes detected."
            });
        }

        if (user.role !== newRole) {
            user.role = newRole;
            if (newRole === "contributor") {
                user.contributions = [];
            } else {
                user.contributions = null;
            }
        }

        if (user.accountType !== newAccountType) {
            if (newAccountType === "premium") {
                const imageRes = await uploadImage(req, "Payment Proof");
                user.accountType = "premium";
                user.previews = "unlimited";
                let expiry = new Date();
                expiry.setFullYear(expiry.getFullYear() + 1);
                user.planExpiry = expiry;
                user.paymentProofPublic_id = imageRes.public_id;
                user.paymentProofUrl = imageRes.secure_url;
            } else {
                if (user.paymentProofPublic_id) {
                    await cloudinary.uploader.destroy(user.paymentProofPublic_id);
                }
                user.accountType = "free";
                user.previews = "0";
                user.paymentProofPublic_id = null;
                user.paymentProofUrl = null;
                user.planExpiry = null;
            }
        }
        user.accountVerified = "pending";
        await user.save();

        const token = generateToken({ name: user.name, email: user.email, id: user._id, role: user.role, accountType: user.accountType });

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1 * 60 * 60 * 1000
        });

        res.clearCookie("AC_Token");

        return res.json({
            success: true,
            message: "Account updated successfully. Now, its under review."
        });
    }
    catch (error) {
        console.log(error);
        return res.json({
            success: false,
            message: "Something went wrong."
        });
    }
};

// ==============================
// Verify the Super Admin
// ==============================
export const verifySuperAdmin = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Inavalid access." });
        }

        let user = await Users.findById(req.user.id).select("role");

        if (!user) {
            return res.json({ success: false, message: "User not found." });
        }

        if (user.role !== "superadmin") {
            return res.json({ success: false, message: "This page is restricted to Super Administrators only." });
        }

        return res.json({ success: true });

    } catch (error) {
        res.json({ success: false, message: "Something went wrong" });
    }
}

// ===============================================
// Retrieving All Accounts For Super Admin Dashboard
// ===============================================
export const getAllAccounts = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        if (req.user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let users = await Users.find({});
            return res.json({ success: true, accounts: users });
        }

    } catch (error) {
        res.json({ success: false, message: "Something went wrong." });
    }
}

// ===============================================
// Retrieving Accounts Based on applied filters
// ===============================================
export const getFilteredAccounts = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        if (req.user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let rawFilter = req.body.filters;
            let filter = {};
            for (const key in rawFilter) {
                if (rawFilter[key]) {
                    filter[key] = rawFilter[key]
                }
            }
            let users = await Users.find(filter);
            return res.json({ success: true, data: users });
        }

    } catch (error) {
        res.json({ success: false, message: "Something went wrong." });
    }
}

// ===============================================
// Retrieving All Papers For Super Admin Dashboard
// ===============================================
export const getAllPapers = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        const user = await Users.findById(req.user.id)
            .select("accountType accountVerified role");

        if (!user) {
            return res.json({
                success: false,
                message: "User not found."
            });
        }
        if (user.role !== "superadmin" || user.accountType !== "premium" || user.accountVerified !== "verified") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let papers = await Past_paper_model.find({});
            return res.json({ success: true, papers });
        }

    } catch (error) {
        res.json({ success: false, message: "Something went wrong." });
    }
}

// ===============================================
// Retrieving Accounts Based on applied filters
// ===============================================
export const getFilteredPapersForSADashboard = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        if (req.user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let rawFilter = req.body.filters;
            let filter = {};
            for (const key in rawFilter) {
                if (rawFilter[key]) {
                    filter[key] = rawFilter[key]
                }
            }
            let users = await Past_paper_model.find(filter);
            return res.json({ success: true, data: users });
        }

    } catch (error) {
        res.json({ success: false, message: "Something went wrong." });
    }
}

// ===============================================
// Paper approval to list on site
// ===============================================
export const publishThePaper = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        if (req.user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let id = req.body.paperId;
            let paper = await Past_paper_model.findById(id);
            if (!paper) {
                return res.json({ success: false, message: "Paper doesn't exists." })
            }
            let user = await Users.findById(paper.contributor_id);
            await sendEmail({ to: user.email, subject: "Paper Published Successfully", html: paperPublishedEmail(user.name, paper.subject) })
            paper.status = "published";
            await paper.save();
            res.json({ success: true });
        }
    } catch (error) {
        console.log("Err = ", error);
        res.json({ success: false, message: "Something went wrong." })
    }
}

// ===============================================
// Paper Rejection along with reason.
// ===============================================
export const rejectThePaper = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        if (req.user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let id = req.body.paperId;
            let paper = await Past_paper_model.findById(id);
            if (!paper) {
                return res.json({ success: false, message: "Paper doesn't exist." })
            }
            let contributer = await Users.findById(paper.contributor_id);
            await sendEmail({ to: contributer.email, subject: "Paper Uploadation Rejected", html: paperRejectionTemp(contributer.name, paper.subject, req.body.reason) })
            paper.status = "rejected";
            await paper.save();
            res.json({ success: true });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Something went wrong." })
    }
}

// ===============================================
// Paper Deletion
// ===============================================
export const delThePaper = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        let user = await Users.findById(req.user.id).select("role contributions");

        if (user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let id = req.body.paperId;
            let paper = await Past_paper_model.findById(id).select("paper_public_id");
            if (!paper) return res.json({ success: false, message: "Paper doesn't exist." });
            await cloudinary.uploader.destroy(paper.paper_public_id);
            await Past_paper_model.deleteOne({ _id: id });
            user.contributions = user.contributions.filter(
                contribution => contribution !== id
            );
            await user.save();
            res.json({ success: true });
        }
    } catch (error) {
        res.json({ success: false, message: "Something went wrong." })
    }
}

// export const changeUserAccountType = (id, setAccount) => {
//     try {
//         if (!req.user) {
//             return res.json({ success: false, message: "Invalid Attempt." });
//         }

//         if (req.user.role !== "superadmin") {
//             return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
//         } else {
//             let id = req.body.id;
//             console.log("Id at 1455 line of controller = ", id);
//             let paper = await Users.findById(id);
//             paper.accountType = "published";
//             await paper.save();
//             res.json({ success: true });
//         }
//     } catch (error) {
//         res.json({ success: false, message: "Something went wrong." })
//     }
// }


// ===============================================
// Users Account Approval/Rejection
// ===============================================
export const changeUserStatus = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({ success: false, message: "Invalid Attempt." });
        }

        if (req.user.role !== "superadmin") {
            return res.json({ success: false, message: "Invalid Attempt, Only SA Can access." });
        } else {
            let id = req.body.id;
            let user = await Users.findById(id);
            if (!user) {
                return res.json({ success: false, message: "User doesn't exist." })
            }
            if (req.body.newValue === "un-verified") {
                await sendEmail({ to: user.email, subject: "Account Request Rejected", html: accountRequestRejectionEmail(user.name, user.role, user.accountType, req.body.reason) });
            }
            if (req.body.newValue === "verified") {
                await sendEmail({ to: user.email, subject: "Account Request Approved", html: accountCreationSuccessEmail(user.name, user.role, user.accountType) });
            }
            user.accountVerified = req.body.newValue;
            await user.save();
            res.json({ success: true });
        }
    } catch (error) {
        console.log("Err = ", error);
        res.json({ success: false, message: "Something went wrong." })
    }
}

// ===============================================
// Account Deletion
// ===============================================
export const delTheAccount = async (req, res) => {
    try {
        if (!req.user) {
            return res.json({
                success: false,
                message: "Invalid attempt."
            });
        }

        const super_admin = await Users.findById(req.user.id).select("role");

        if (!super_admin || super_admin.role !== "superadmin") {
            return res.json({
                success: false,
                message: "Invalid attempt. Only Super Admin can access this resource."
            });
        }

        const { userId, reason } = req.body;

        const user = await Users.findById(userId);

        if (!user) {
            return res.json({
                success: false,
                message: "User doesn't exist."
            });
        }

        if (user.paymentProofPublic_id) {
            await cloudinary.uploader.destroy(user.paymentProofPublic_id);
        }

        await Users.findByIdAndDelete(userId);

        await sendEmail({ to: user.email, subject: "Account Deletion", html: accountDeletionTemp(user.name, reason) });

        return res.json({
            success: true
        });

    } catch (error) {
        return res.json({
            success: false,
            message: "Something went wrong."
        });
    }
};

// ==============================
// Feedback Handling
// ==============================
export const contactUs = async (req, res) => {
    try {

        const {
            name,
            email,
            category,
            subject,
            message
        } = req.body;

        if (
            !name ||
            !email ||
            !category ||
            !subject ||
            !message
        ) {
            return res.json({
                success: false,
                message: "Fill all required fields."
            });
        }

        await sendEmail({ to: process.env.SMTP_USER, subject: `PastPapers Pro | ${category}`, html: contactUsEmail(name, email, category, subject, message) })

        res.json({
            success: true,
            message: "Thank you for your feedback."
        });

    }
    catch (err) {

        console.log(err);

        res.json({
            success: false,
            message: "Unable to send feedback."
        });

    }
};
