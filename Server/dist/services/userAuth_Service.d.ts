export declare function UserRegister_Service(data: object): Promise<"User Already Exists!" | {
    message: string;
    user: {
        email: string;
        username: string;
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
//# sourceMappingURL=userAuth_Service.d.ts.map