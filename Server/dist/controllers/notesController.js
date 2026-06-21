import { CreateNotes_service, ReadNotes_service } from '../services/notesService.js';
export const handle_create_Notes = async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(500).json({
                message: 'Something is Incomplete...',
            });
        }
        ;
        const msg = await CreateNotes_service({ title, content }, req.user?.id);
        return res.status(201).json(msg);
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Create Notes failed!',
            error: error.message,
        });
    }
};
export const handle_read_Notes = async (req, res) => {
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
        }
        else {
            return res.status(result.status).json({
                message: result.message,
                error: result.error
            });
        }
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Read Notes failed!',
            error: error.message,
        });
    }
};
//# sourceMappingURL=notesController.js.map