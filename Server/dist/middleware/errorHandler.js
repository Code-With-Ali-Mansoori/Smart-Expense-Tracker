export function notFoundHandler(req, res) {
    res.status(404).json({
        error: 'Not Found',
        path: req.originalUrl,
    });
}
export function errorHandler(err, _req, res, _next) {
    console.error(err);
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    res.status(status).json({
        error: message,
        status,
    });
}
//# sourceMappingURL=errorHandler.js.map