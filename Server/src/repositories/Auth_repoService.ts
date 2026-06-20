import { prisma } from "../config/prisma_config.js";

interface userdata {
    username: string; email: string, password: string, confirm_password: string
}

interface userLogin {
    email: string, refreshToken: string
}

interface userLogin2 {
    email: string, OldrefreshToken: string, NewrefreshToken : string
}

// Checking User by Email
export const CheckUser_Query = async (email: string) => {
    return await prisma.user.findUnique({
        where: {
            email
        }
    });
};

//Create new User
export const CreateUser_Query = async ({ username, email, password, confirm_password }: userdata) => {
    return await prisma.user.create({
        data: {
            username,
            email,
            password,
            confirm_password,
        },
    });
};

//Store Refresh Token in UserDB
export const LoginUser_Query = async ({ email, refreshToken }: userLogin) => {
    return await prisma.user.update({
        where: {
            email,
        },
        data: {
            Refresh_Token: refreshToken
        },
    });
};

//Remove RefreshToken From DB
export const LogOutUser_Query = async ( email : string) => {
    return await prisma.user.update({
        where: {
            email,
        },
        data: {
            Refresh_Token: null
        },
    });
};

export const Rotate_RefreshToken_Query = async ({ email, OldrefreshToken, NewrefreshToken }: userLogin2) => {
    return await prisma.user.update({
        where: {
            email,
            Refresh_Token: OldrefreshToken
        },
        data: {
            Refresh_Token: NewrefreshToken
        },
    });
};