import { Request, Response, NextFunction } from 'express';
interface ErrorWithStatus extends Error {
    status?: number;
}
export declare function notFoundHandler(req: Request, res: Response): void;
export declare function errorHandler(err: ErrorWithStatus, _req: Request, res: Response, _next: NextFunction): void;
export {};
//# sourceMappingURL=errorHandler.d.ts.map