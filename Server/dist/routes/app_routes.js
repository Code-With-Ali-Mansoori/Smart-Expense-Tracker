import express from 'express';
import { handle_UserLogin, handle_UserRegister } from '../controllers/userAuth.js';
const router = express.Router();
router.post('/register', handle_UserRegister);
router.post('/login', handle_UserLogin);
export default router;
//# sourceMappingURL=app_routes.js.map