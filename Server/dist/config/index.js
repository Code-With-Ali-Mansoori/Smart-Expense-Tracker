const config = {
    port: parseInt(process.env.PORT || '4000', 10),
    env: process.env.NODE_ENV || 'development',
    Redis_URL: process.env.REDIS_URL,
    Access_JWT: process.env.ACCESS_TOKEN_SECRET,
    Refresh_JWT: process.env.REFRESH_TOKEN_SECRET,
    Gemini_API_KEY: process.env.Gemini_API_KEY
};
export default config;
//# sourceMappingURL=index.js.map