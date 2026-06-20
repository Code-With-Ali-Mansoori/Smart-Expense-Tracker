import { UserLogin_Service, UserRegister_Service } from '../services/userAuth_Service.js';
export async function handle_UserRegister(req, res) {
    try {
        const data = req.body;
        const { username, email, password, confirm_password } = data || {};
        // Basic field presence check
        if (!username || !email || !password || !confirm_password) {
            return res.status(400).json({
                message: 'All fields are required',
            });
        }
        const user = await UserRegister_Service({ username, email, password, confirm_password });
        return res.status(201).json({
            data: user
        });
    }
    catch (error) {
        // Check for validation errors from Zod
        if (error.validationErrors) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: error.validationErrors,
            });
        }
        // Check for password mismatch error
        if (error.message.includes('Password and confirm password do not match')) {
            return res.status(400).json({
                message: error.message,
            });
        }
        // Generic error handling
        return res.status(500).json({
            message: 'Registration failed',
            error: error.message,
        });
    }
}
;
export async function handle_UserLogin(req, res) {
    try {
        const { email, password } = req.body;
        // Basic field presence check
        if (!email || !password) {
            return res.status(400).json({
                message: 'All fields are required',
            });
        }
        ;
        const data_msg = await UserLogin_Service({ email, password });
        if (typeof (data_msg.message) === 'string') {
            return res.status(401).json({
                message: data_msg.message
            });
        }
        res.cookie("accessToken", data_msg.message.AccesToken, {
            httpOnly: true,
            secure: true,
        });
        res.cookie("refreshToken", data_msg.message.RefreshToken, {
            httpOnly: true,
            secure: true,
        });
        return res.status(201).json({
            message: 'User Login SSuccesfully!'
        });
    }
    catch (error) {
        // Check for validation errors from Zod
        if (error.validationErrors) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: error.validationErrors,
            });
        }
        // // Check for password mismatch error
        // if (error.message.includes('Password and confirm password do not match')) {
        //   return res.status(400).json({
        //     message: error.message,
        //   });
        // }
        // Generic error handling
        console.log(error);
        return res.status(500).json({
            message: 'Login failed',
            error: error.message,
        });
    }
}
;
//# sourceMappingURL=userAuth.js.map