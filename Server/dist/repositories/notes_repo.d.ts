export declare const Create_Notes_Query: (title: string, content: string, userId: number, AI_contentId: number) => Promise<{
    id: number;
    userId: number;
    Title: string;
    Content: string;
    ai_Content_id: number;
}>;
export declare const Create_AINotes_Query: (ai_content: string, tags: string) => Promise<{
    id: number;
    summary_content: string;
    Notes_tags: string;
}>;
export declare const Get_Note_By_Id_Query: (id: number) => Promise<({
    ai_content: {
        id: number;
        summary_content: string;
        Notes_tags: string;
    };
} & {
    id: number;
    userId: number;
    Title: string;
    Content: string;
    ai_Content_id: number;
}) | null>;
export declare const Delete_Note_By_Id_Query: (id: number) => Promise<{
    id: number;
    userId: number;
    Title: string;
    Content: string;
    ai_Content_id: number;
}>;
export declare const Delete_AI_Content_By_Id_Query: (id: number) => Promise<{
    id: number;
    summary_content: string;
    Notes_tags: string;
}>;
export declare const Update_Note_Query: (id: number, title: string, content: string) => Promise<{
    id: number;
    userId: number;
    Title: string;
    Content: string;
    ai_Content_id: number;
}>;
export declare const Update_AI_Content_Query: (id: number, summary: string, tags: string) => Promise<{
    id: number;
    summary_content: string;
    Notes_tags: string;
}>;
//# sourceMappingURL=notes_repo.d.ts.map