import express from 'express';
import { handle_create_Notes, handle_read_Notes } from '../controllers/notesController.js';
import { handleAuth } from '../middleware/Auth.js';
const notes_route = express.Router();
notes_route.post('/create-notes', handleAuth, handle_create_Notes);
notes_route.get('/read-notes/:id', handleAuth, handle_read_Notes);
export default notes_route;
//# sourceMappingURL=notes_routes.js.map