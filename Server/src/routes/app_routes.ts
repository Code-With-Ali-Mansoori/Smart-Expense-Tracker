import express, { Router } from 'express';
import { handle_UserLogin, handle_UserRegister } from '../controllers/userAuth.js';

const router: Router = express.Router();

router.post('/register', handle_UserRegister);
router.post('/login', handle_UserLogin);

export default router;