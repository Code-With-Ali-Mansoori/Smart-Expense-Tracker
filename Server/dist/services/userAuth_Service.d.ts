export declare function UserRegister_Service(data: object): Promise<"User Already Exists!" | {
    message: string;
    user: {
        username: string;
        email: string;
        password: string;
        confirm_password: string;
        id: number;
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
export declare function UserRefresh_Service(refreshToken: string): Promise<{
    message: string;
} | {
    message: {
        AccesToken: string;
        RefreshToken: string;
    };
}>;
//# sourceMappingURL=userAuth_Service.d.ts.map