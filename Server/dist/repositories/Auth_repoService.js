import { prisma } from "../config/prisma_config.js";
// Checking User by Email
export const CheckUser_Query = async (email) => {
    return await prisma.user.findUnique({
        where: {
            email
        }
    });
};
//Create new User
export const CreateUser_Query = async ({ username, email, password, confirm_password }) => {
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
export const LoginUser_Query = async ({ email, refreshToken }) => {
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
export const LogOutUser_Query = async (email) => {
    return await prisma.user.update({
        where: {
            email,
        },
        data: {
            Refresh_Token: null
        },
    });
};
export const Rotate_RefreshToken_Query = async ({ email, OldrefreshToken, NewrefreshToken }) => {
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
//# sourceMappingURL=Auth_repoService.js.map