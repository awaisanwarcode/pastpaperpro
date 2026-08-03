import { decodeToken } from "../HelperFuns/helper.js";

export const UserMw = (req, res, next) => {
    try {
        let token = req.cookies.token;
        if (!token) {
            return res.json({
                success: false,
                message: "Please login first."
            });
        }
        let user = decodeToken(token);
        if (!user) {
            return res.json({
                success: false,
                message: "Invalid attempt, please login again."
            });
        }
        req.user = user;
        next();
    } catch (error) {
        console.log("Error = ", error);
        return res.json({
            success: false,
            message: "Invalid attempt, please login again."
        });
    }
}