import { z } from 'zod';
export declare const Validate_Register_UserData: z.ZodObject<{
    username: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
    confirm_password: z.ZodString;
}, z.core.$strip>;
export declare const Validate_Login_UserData: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=validator.d.ts.map