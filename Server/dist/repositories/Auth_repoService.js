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
//# sourceMappingURL=Auth_repoService.js.map