import { Request, Response } from 'express';
import { CreateNotes_service, ReadNotes_service, DeleteNotes_service, UpdateNotes_service } from '../services/notesService.js';

export const handle_create_Notes = async (req: Request, res: Response): Promise<object> => {
try {

    const {title, content} = req.body;

    if ( !title || !content ) {
        return res.status(500).json({
            message: 'Something is Incomplete...',
        });
    };

    const msg = await CreateNotes_service({title, content}, req.user?.id!);
    return res.status(201).json(msg);
     
} catch (error : any) {
    console.log(error);

    return res.status(500).json({
      message: 'Create Notes failed!',
      error: error.message,
    });   
}};

export const handle_read_Notes = async (req: Request, res: Response): Promise<object> => {
try {
    const noteId = parseInt(req.params.id, 10);
    const userId = req.user?.id;

    if (isNaN(noteId)) {
        return res.status(400).json({
            message: 'Invalid Note ID',
        });
    }

    if (!userId) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const result = await ReadNotes_service(noteId, userId);
    
    if (result.status === 200) {
        return res.status(200).json(result.data);
    } else {
        return res.status(result.status).json({
            message: result.message,
            error: result.error
        });
    }
     
} catch (error : any) {
    console.log(error);

    return res.status(500).json({
      message: 'Read Notes failed!',
      error: error.message,
    });   
}};

export const handle_delete_Notes = async (req: Request, res: Response): Promise<object> => {
try {
    const noteId = parseInt(req.params.id, 10);
    const userId = req.user?.id;

    if (isNaN(noteId)) {
        return res.status(400).json({
            message: 'Invalid Note ID',
        });
    }

    if (!userId) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const result = await DeleteNotes_service(noteId, userId);
    
    if (result.status === 200) {
        return res.status(200).json({
            message: result.message
        });
    } else {
        return res.status(result.status).json({
            message: result.message,
            error: result.error
        });
    }
     
} catch (error : any) {
    console.log(error);

    return res.status(500).json({
      message: 'Delete Notes failed!',
      error: error.message,
    });   
}};

export const handle_update_Notes = async (req: Request, res: Response): Promise<object> => {
    try {
        const noteId = parseInt(req.params.id, 10);
        const userId = req.user?.id;

        if (isNaN(noteId)) {
            return res.status(400).json({
                message: 'Invalid Note ID',
            });
        }

        if (!userId) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        const { title, content } = req.body;

        // Validate at least one of title or content is provided
        if (title === undefined && content === undefined) {
            return res.status(400).json({
                message: 'At least one of title or content must be provided for update',
            });
        }

        // If provided, validate they are non-empty strings
        if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
            return res.status(400).json({
                message: 'Title must be a non-empty string',
            });
        }

        if (content !== undefined && (typeof content !== 'string' || content.trim() === '')) {
            return res.status(400).json({
                message: 'Content must be a non-empty string',
            });
        }

        const result = await UpdateNotes_service(noteId, { title, content }, userId);

        if (result.status === 200) {
            return res.status(200).json({
                message: result.message,
                data: result.data
            });
        } else {
            return res.status(result.status).json({
                message: result.message,
                error: result.error
            });
        }

    } catch (error: any) {
        console.log(error);

        return res.status(500).json({
            message: 'Update Notes failed!',
            error: error.message,
        });
    }
};