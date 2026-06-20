interface userdata {
    username: string;
    email: string;
    password: string;
    confirm_password: string;
}
interface userLogin {
    email: string;
    refreshToken: string;
}
export declare const CheckUser_Query: (email: string) => Promise<{
    id: number;
    email: string;
    username: string;
    password: string;
    confirm_password: string;
    Refresh_Token: string | null;
} | null>;
export declare const CreateUser_Query: ({ username, email, password, confirm_password }: userdata) => Promise<{
    id: number;
    email: string;
    username: string;
    password: string;
    confirm_password: string;
    Refresh_Token: string | null;
}>;
export declare const LoginUser_Query: ({ email, refreshToken }: userLogin) => Promise<{
    id: number;
    email: string;
    username: string;
    password: string;
    confirm_password: string;
    Refresh_Token: string | null;
}>;
export declare const LogOutUser_Query: (email: string) => Promise<{
    id: number;
    email: string;
    username: string;
    password: string;
    confirm_password: string;
    Refresh_Token: string | null;
}>;
export {};
//# sourceMappingURL=Auth_repoService.d.ts.map