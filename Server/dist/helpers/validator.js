import { z } from 'zod';
export const Validate_Register_UserData = z.object({
    username: z.string(),
    email: z.email(),
    password: z.string().min(8),
    confirm_password: z.string().min(8),
});
export const Validate_Login_UserData = z.object({
    email: z.email(),
    password: z.string().min(8),
});
//# sourceMappingURL=validator.js.map