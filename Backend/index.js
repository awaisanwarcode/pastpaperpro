import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import Router from "./Router/router.js";
const app = express();
app.use(express.json(express.urlencoded({ extended: true })));
app.use(cookieParser());
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: `${process.env.FRONTEND_URL}`,
    credentials: true
}));
app.use(Router);

app.use((err, req, res, next) => {
    if (err && err.code === "LIMIT_FILE_SIZE") {
        return res.json({
            success: false,
            message: "File is too large. Images can be up to 10 MB each and PDFs up to 20 MB."
        });
    }

    if (err && err.code === "LIMIT_UNEXPECTED_FILE") {
        return res.json({
            success: false,
            message: "You can upload up to 2 images or a single PDF."
        });
    }

    console.log("Server error =", err);
    if (res.headersSent) {
        return next(err);
    }
    return res.status(500).json({ success: false, message: "Something went wrong." });
});

app.listen(PORT, () => {
    console.log(`Alhumdulilah App is listening on port ${PORT}`);
})
