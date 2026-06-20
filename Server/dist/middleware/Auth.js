import jwt from "jsonwebtoken";
import config from "../config/index.js";
export const handleAuth = (req, res, next) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            res.status(401).json({
                message: "No AccesToken Found!",
            });
            return;
        }
        const decoded = jwt.verify(token, config.Access_JWT);
        req.user = decoded;
        next();
    }
    catch (error) {
        console.log(error);
        res.status(401).json({
            message: "Token Invalid",
        });
        return;
    }
};
//# sourceMappingURL=Auth.js.map