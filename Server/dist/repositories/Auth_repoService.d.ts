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
interface userLogin2 {
    email: string;
    OldrefreshToken: string;
    NewrefreshToken: string;
}
export declare const CheckUser_Query: (email: string) => Promise<{
    username: string;
    email: string;
    password: string;
    confirm_password: string;
    id: number;
    Refresh_Token: string | null;
} | null>;
export declare const CreateUser_Query: ({ username, email, password, confirm_password }: userdata) => Promise<{
    username: string;
    email: string;
    password: string;
    confirm_password: string;
    id: number;
    Refresh_Token: string | null;
}>;
export declare const LoginUser_Query: ({ email, refreshToken }: userLogin) => Promise<{
    username: string;
    email: string;
    password: string;
    confirm_password: string;
    id: number;
    Refresh_Token: string | null;
}>;
export declare const LogOutUser_Query: (email: string) => Promise<{
    username: string;
    email: string;
    password: string;
    confirm_password: string;
    id: number;
    Refresh_Token: string | null;
}>;
export declare const Rotate_RefreshToken_Query: ({ email, OldrefreshToken, NewrefreshToken }: userLogin2) => Promise<{
    username: string;
    email: string;
    password: string;
    confirm_password: string;
    id: number;
    Refresh_Token: string | null;
}>;
export {};
//# sourceMappingURL=Auth_repoService.d.ts.map