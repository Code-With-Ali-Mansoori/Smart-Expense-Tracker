import redis from "../config/redis_config.js";
import { generateAccessToken, generateRefreshToken } from "../helpers/Tokens.js";
import { Validate_Login_UserData, Validate_Register_UserData } from "../helpers/validator.js";
import { CheckUser_Query, CreateUser_Query, LoginUser_Query, LogOutUser_Query } from "../repositories/Auth_repoService.js";
import { ZodError } from "zod";
import config from '../config/index.js';
import jwt from 'jsonwebtoken';
export async function UserRegister_Service(data) {
    try {
        const { username, email, password, confirm_password } = Validate_Register_UserData.parse(data);
        if (password !== confirm_password) {
            throw new Error('Password and confirm password do not match');
        }
        const userData = await CheckUser_Query(email);
        if (!userData || userData === null) {
            const user = await CreateUser_Query({ username, email, password, confirm_password });
            return { message: 'User Registered Successfully!', user };
        }
        ;
        return 'User Already Exists!';
    }
    catch (error) {
        if (error instanceof ZodError) {
            const fieldErrors = error.issues.reduce((acc, err) => {
                const field = err.path.join('.');
                acc[field] = err.message;
                return acc;
            }, {});
            const err = new Error('Validation failed');
            err.validationErrors = fieldErrors;
            throw err;
        }
        throw error;
    }
}
;
export async function UserLogin_Service(data) {
    try {
        const { email, password } = Validate_Login_UserData.parse(data);
        const userData = await CheckUser_Query(email);
        if (!userData || userData === null) {
            return { message: 'User Not found!' };
        }
        ;
        if (userData.password !== password) {
            return { message: 'InValid Password!' };
        }
        ;
        const payLoad = {
            id: userData.id,
            email: userData.email
        };
        const accessToken = generateAccessToken(payLoad);
        const refreshToken = generateRefreshToken(payLoad);
        await LoginUser_Query({ email, refreshToken }); // Refresh Token Store in DB
        const redisKey = `refreshToken:user:${userData.id}`;
        // Caching RefreshToken in Redis as a hash
        await redis.hset(redisKey, {
            userId: userData.id,
            refreshToken,
            email: userData.email,
            createdAt: Date.now().toString(),
        });
        return {
            message: {
                RefreshToken: refreshToken,
                AccesToken: accessToken,
            },
        };
    }
    catch (error) {
        if (error instanceof ZodError) {
            const fieldErrors = error.issues.reduce((acc, err) => {
                const field = err.path.join('.');
                acc[field] = err.message;
                return acc;
            }, {});
            const err = new Error('Validation failed');
            err.validationErrors = fieldErrors;
            throw err;
        }
        throw error;
    }
}
;
export async function UserLogOut_Service(refreshToken) {
    try {
        const decoded = jwt.verify(refreshToken, config.Refresh_JWT);
        if (!decoded) {
            return { message: 'No Data Found in Refresh Token!' };
        }
        ;
        //Remove Refresh Token in Cach
        const redisKey = `refreshToken:user:${decoded.id}`;
        await redis.del(redisKey);
        await LogOutUser_Query(decoded.email);
        return { message: "Logout Successfull!" };
    }
    catch (error) {
        if (error instanceof ZodError) {
            const fieldErrors = error.issues.reduce((acc, err) => {
                const field = err.path.join('.');
                acc[field] = err.message;
                return acc;
            }, {});
            const err = new Error('Validation failed');
            err.validationErrors = fieldErrors;
            throw err;
        }
        throw error;
    }
}
;
//# sourceMappingURL=userAuth_Service.js.map