import redis from "../config/redis_config.js";
import { generateAccessToken, generateRefreshToken } from "./Tokens.js";
export const Generate_setUp_Token = async (data) => {
    const payLoad = {
        id: data.id,
        email: data.email
    };
    const accessToken = generateAccessToken(payLoad);
    const refreshToken = generateRefreshToken(payLoad);
    const redisKey = `refreshToken:user:${payLoad.id}`;
    // Caching RefreshToken in Redis as a hash
    await redis.hset(redisKey, {
        userId: data.id,
        refreshToken,
        email: data.email,
        createdAt: Date.now().toString(),
    });
    return {
        refreshToken,
        accessToken,
    };
};
//# sourceMappingURL=Token_set.js.map