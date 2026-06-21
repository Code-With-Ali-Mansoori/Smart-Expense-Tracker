interface notesCreate {
    title: string;
    content: string;
}
export declare const CreateNotes_service: (data: notesCreate, userId: number) => Promise<object>;
export declare const ReadNotes_service: (noteId: number, userId: number) => Promise<any>;
export {};
//# sourceMappingURL=notesService.d.ts.map