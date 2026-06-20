interface userData {
    id: number;
    email: string;
    Refresh_Token?: string | null;
    confirm_password?: string;
    password?: string;
    username?: string;
}
interface returnType {
    refreshToken: string;
    accessToken: string;
}
export declare const Generate_setUp_Token: (data: userData) => Promise<returnType>;
export {};
//# sourceMappingURL=Token_set.d.ts.map