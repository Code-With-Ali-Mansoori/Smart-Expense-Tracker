import express, { Router } from 'express';
import { handle_UserLogin, handle_UserRegister, handleLogout_User } from '../controllers/userAuth.js';
import { handleAuth } from '../middleware/Auth.js';

const router: Router = express.Router();

router.post('/register', handle_UserRegister);
router.post('/login', handle_UserLogin);
router.get('/logout', handleAuth ,handleLogout_User )

export default router;