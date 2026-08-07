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
app.listen(PORT, () => {
    console.log(`Alhumdulilah App is listening on port ${port}`);
})
