import jwt from "jsonwebtoken";
import config from "../config/index.js";
// Access Token - Short lived
export const generateAccessToken = (user) => {
    return jwt.sign({
        userId: user.id,
        email: user.email,
    }, config.Access_JWT, { expiresIn: '10m' });
};
// Refresh Token - Long lived
export const generateRefreshToken = (user) => {
    return jwt.sign({
        userId: user.id,
        email: user.email,
    }, config.Refresh_JWT, { expiresIn: '1d' });
};
//# sourceMappingURL=Tokens.js.map