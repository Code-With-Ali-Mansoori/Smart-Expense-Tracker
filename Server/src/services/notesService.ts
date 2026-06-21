import redis from "../config/redis_config.js";
import { generate_content } from "../helpers/genAi_config.js";
import { Create_AINotes_Query, Create_Notes_Query, Get_Note_By_Id_Query } from "../repositories/notes_repo.js";

interface notesCreate {
    title: string,
    content: string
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
        const key = `users${ai.id}:notes:${createdNotes.id}`;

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
