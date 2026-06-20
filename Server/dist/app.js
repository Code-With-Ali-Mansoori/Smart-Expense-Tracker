import express from 'express';
import routes from './routes/app_routes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', routes);
//Middlewear Handles Error and Not Exist Endpoints 
app.use(notFoundHandler);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map