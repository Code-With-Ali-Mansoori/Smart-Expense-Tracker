import redis from "../config/redis_config.js";
import { generate_content } from "../helpers/genAi_config.js";
import { Create_AINotes_Query, Create_Notes_Query, Get_Note_By_Id_Query, Delete_Note_By_Id_Query, Delete_AI_Content_By_Id_Query, Update_Note_Query, Update_AI_Content_Query } from "../repositories/notes_repo.js";

interface notesCreate {
    title: string,
    content: string
}

interface NotesUpdate {
    title?: string;
    content?: string;
}

export const CreateNotes_service = async (data: notesCreate, userId: number): Promise<object> => {
    try {

        const { title, content } = data;

        const { summary, tags } = await generate_content(title, content); //Generate with AI
        const ai = await Create_AINotes_Query(summary, tags);  //Store in AI_content DB

        const createdNotes = await Create_Notes_Query(title, content, userId, ai.id); //Store in Notes DB
        const d = await Get_Note_By_Id_Query(createdNotes.id);  //Query Related Data together

        const paylaod = {
            Title : d?.Title,
            UserContent :  d?.Content,
            AI_summary : d?.ai_content.summary_content,
            AI_tags : d?.ai_content.Notes_tags,
            userId : d?.userId,
            notesId : d?.id
        };

        //Cahced in Redis
        const key = `users${userId}:notes:${createdNotes.id}`;

        await redis.hset(key, paylaod);
        await redis.expire(key, 300);   // 5 minutes = 300 seconds

        // const dta = await redis.hgetall(key);
        // console.log('Cached Notes => ',dta);
        // console.log('Fetched Notes => ',createdNotes);
        // console.log('New Paylaod => ',d);
        
        return {
            message: 'Notes Created!',
        };

    } catch (error: any) {
        console.log(error);

        return {
            message: 'Create Notes failed!',
            error: error.message,
        };
    }
}

export const ReadNotes_service = async (noteId: number, userId: number): Promise<any> => {
    try {
        const key = `users${userId}:notes:${noteId}`;

        // fetch from cache
        try {
            const cachedNote = await redis.hgetall(key);

            // Check if the hash has fields (hgetall returns {} if key doesn't exist)
            if (cachedNote && Object.keys(cachedNote).length > 0) {
                console.log("Serving note from cache...", cachedNote);
                
                // Ownership validation
                const noteUserId = parseInt(cachedNote.userId, 10);
                if (noteUserId !== userId) {
                    return {
                        status: 403,
                        message: "Unauthorized to access this note"
                    };
                }

                return {
                    status: 200,
                    data: {
                        Title: cachedNote.Title,
                        Content: cachedNote.UserContent,
                        Notes_tags: cachedNote.AI_tags,
                        summary_content: cachedNote.AI_summary
                    }
                };
            }
        } catch (cacheError) {
            console.error("Cache read error:", cacheError);
        }

        // Fetch from database
        const note = await Get_Note_By_Id_Query(noteId);

        if (!note) {
            return {
                status: 404,
                message: "Note not found"
            };
        }

        // validation
        if (note.userId !== userId) {
            return {
                status: 403,
                message: "Unauthorized to access this note"
            };
        }

        // Store in cache as Hash fields
        try {

            const paylaod = {
                Title : note.Title,
                UserContent :  note.Content,
                AI_summary : note.ai_content.summary_content,
                AI_tags : note.ai_content.Notes_tags,
                userId : note.userId,
                notesId : note.id
            };

            await redis.hset(key, paylaod);
            await redis.expire(key, 300);

        } catch (cacheError) {
            console.error("Cache write error:", cacheError);
        };

        return {
            status: 200,
            data: {
                Title: note.Title,
                Content: note.Content,
                Notes_tags: note.ai_content.Notes_tags,
                summary_content: note.ai_content.summary_content
            }
        };

    } catch (error: any) {
        console.log(error);
        return {
            status: 500,
            message: 'Read Notes failed!',
            error: error.message,
        };
    }
}

export const DeleteNotes_service = async (noteId: number, userId: number): Promise<any> => {
    try {
        const key = `users${userId}:notes:${noteId}`;

        // 1. Search in cache first. If found, delete it.
        try {
            const cachedNote = await redis.hgetall(key);
            if (cachedNote && Object.keys(cachedNote).length > 0) {
                console.log("Found in cache, deleting...");
                await redis.del(key);
            }
        } catch (cacheError) {
            console.error("Cache delete error:", cacheError);
        }

        // 2. Fetch from database to verify existence and ownership
        const note = await Get_Note_By_Id_Query(noteId);
        if (!note) {
            return {
                status: 404,
                message: "Note not found"
            };
        }

        if (note.userId !== userId) {
            return {
                status: 403,
                message: "Unauthorized to delete this note"
            };
        }

        // 3. Delete from DB: Note first, then AI Content
        await Delete_Note_By_Id_Query(noteId);
        await Delete_AI_Content_By_Id_Query(note.ai_Content_id);

        return {
            status: 200,
            message: "Note deleted successfully"
        };

    } catch (error: any) {
        console.error(error);
        return {
            status: 500,
            message: 'Delete Notes failed!',
            error: error.message,
        };
    }
}

export const UpdateNotes_service = async (noteId: number, data: NotesUpdate, userId: number): Promise<any> => {
    try {
        const { title, content } = data;

        // 1. Fetch existing note to verify existence and ownership
        const note = await Get_Note_By_Id_Query(noteId);
        if (!note) {
            return {
                status: 404,
                message: "Note not found"
            };
        }

        if (note.userId !== userId) {
            return {
                status: 403,
                message: "Unauthorized to update this note"
            };
        }

        // 2. Merge updated fields with existing ones
        const updatedTitle = title !== undefined ? title : note.Title;
        const updatedContent = content !== undefined ? content : note.Content;

        // 3. Re-generate AI summary and tags
        const { summary, tags } = await generate_content(updatedTitle, updatedContent);

        // 4. Update database tables
        await Update_AI_Content_Query(note.ai_Content_id, summary, tags);
        await Update_Note_Query(noteId, updatedTitle, updatedContent);

        // 5. Update Redis cache
        const key = `users${userId}:notes:${noteId}`;

        const payload = {
            Title: updatedTitle,
            UserContent: updatedContent,
            AI_summary: summary,
            AI_tags: tags,
            userId: userId.toString(),
            notesId: noteId.toString()
        };

        try {
            await redis.hset(key, payload);
            await redis.expire(key, 300); // Expire in 5 minutes

        } catch (cacheError) {
            console.error("Cache update error:", cacheError);
        }

        // 6. Return response payload matching ReadNotes_service output fields
        return {
            status: 200,
            message: "Note updated successfully",
            data: {
                Title: updatedTitle,
                Content: updatedContent,
                Notes_tags: tags,
                summary_content: summary
            }
        };

    } catch (error: any) {
        console.error(error);
        return {
            status: 500,
            message: 'Update Notes failed!',
            error: error.message
        };
    }
}
