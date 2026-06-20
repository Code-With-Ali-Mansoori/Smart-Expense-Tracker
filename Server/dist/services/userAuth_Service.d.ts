export declare function UserRegister_Service(data: object): Promise<"User Already Exists!" | {
    message: string;
    user: {
        id: number;
        email: string;
        username: string;
        password: string;
        confirm_password: string;
        Refresh_Token: string | null;
    };
}>;
export declare function UserLogin_Service(data: object): Promise<{
    message: string;
} | {
    message: {
        RefreshToken: string;
        AccesToken: string;
    };
}>;
export declare function UserLogOut_Service(refreshToken: string): Promise<{
    message: string;
}>;
//# sourceMappingURL=userAuth_Service.d.ts.map