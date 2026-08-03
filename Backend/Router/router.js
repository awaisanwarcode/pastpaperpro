import express from "express";
import * as controller from "../Controller/controller.js";
import { UserMw } from "../Middlewares/userMW.js";
import upload from "../Config/multer.js";

const Router = express.Router();

// ======================================================
// Authentication - Registration
// ======================================================
Router.post("/user/register", upload.single("img"), controller.registerUser);
Router.post("/user/email/verify", upload.single("img"), controller.verifyUserEmail);

// ======================================================
// Authentication - Login / Logout
// ======================================================
Router.post("/user/login", controller.login);
Router.get("/user/logout", controller.logOut);
Router.get("/user/isLoggedIn", UserMw, controller.isUserLoggedIn);

// ======================================================
// Social Authentication
// ======================================================
Router.get("/auth/google", controller.googleLogin);
Router.get("/google/callback", controller.googleCallback);

Router.get("/auth/github", controller.githubLogin);
Router.get("/github/callback", controller.githubCallback);

// ======================================================
// Password Management
// ======================================================
Router.post("/forget/password", controller.forgetPassword);
Router.post("/reset/password", controller.ResetPass);

// ======================================================
// Contributor Authentication
// ======================================================
Router.get("/contributor/verify", UserMw, controller.verifyContributorAccess);

// ======================================================
// Past Papers
// ======================================================
Router.get("/get/pastpapers", controller.getPastpapers);
Router.post("/filtered/paper", controller.filteredPapers);
Router.post("/get/paper", UserMw, controller.getPaper);
Router.post("/download/paper", UserMw, controller.paperDownload);

// ======================================================
// User Contributions
// ======================================================
Router.post("/user/upload/paper", UserMw, upload.single("paperImage"), controller.uploadPaper);
Router.get("/get/contributions", UserMw, controller.getContributions);
Router.post("/get/paperDetails/toEdit", UserMw, controller.getPaperDetailsToEdit);
Router.post("/save/changes", UserMw, upload.single("updatedImage"), controller.saveEditedPaper);
Router.post("/del/contributions", UserMw, controller.delContribution);

// ======================================================
// AI Features
// ======================================================
Router.get("/ai/grantAccess", UserMw, controller.verifyAccessToAI);
Router.post("/ai/getConversation", UserMw, controller.getAIResponse);

// ======================================================
// Account Change
// ======================================================
Router.get("/user/account-details", UserMw, controller.getAccountDetails);
Router.post("/verify/email/account-change", UserMw, controller.verifyEmailToChangeAccount);
Router.post("/change-account", UserMw, upload.single("img"), controller.ChangeAccountTypeCont);

// ======================================================
// Super Admin Routes
// ======================================================
Router.get("/verify/superadmin", UserMw, controller.verifySuperAdmin);
Router.get("/get/all/accounts", UserMw, controller.getAllAccounts);
Router.post("/filtered/accounts", UserMw, controller.getFilteredAccounts);
Router.get("/get/all/papers", UserMw, controller.getAllPapers);
Router.post("/SADashboard/filtered/papers", UserMw, controller.getFilteredPapersForSADashboard);
Router.post("/publish/paper", UserMw, controller.publishThePaper);
Router.post("/reject/paper", UserMw, controller.rejectThePaper);
Router.post("/del/paper", UserMw, controller.delThePaper);
// Router.post("/change/accountType", UserMw, controller.changeUserAccountType);
Router.post("/change/status", UserMw, controller.changeUserStatus);



Router.post("/submit/feedback", controller.contactUs);

export default Router;