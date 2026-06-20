import express from 'express';
import { handle_Generate_Token, handle_UserLogin, handle_UserRegister, handleLogout_User } from '../controllers/userAuth.js';
import { handleAuth } from '../middleware/Auth.js';
const router = express.Router();
router.post('/register', handle_UserRegister);
router.post('/login', handle_UserLogin);
router.get('/logout', handleAuth, handleLogout_User);
router.get('/refresh-token', handle_Generate_Token);
export default router;
//# sourceMappingURL=app_routes.js.map