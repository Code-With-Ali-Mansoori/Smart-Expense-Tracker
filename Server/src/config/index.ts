interface Config {
  port: number;
  env: string;
  Redis_URL: string;
  Access_JWT : string;
  Refresh_JWT : string;
}

const config: Config = {
  port: parseInt(process.env.PORT || '4000', 10),
  env: process.env.NODE_ENV || 'development',
  Redis_URL : process.env.REDIS_URL as string,
  Access_JWT : process.env.ACCESS_TOKEN_SECRET!,
  Refresh_JWT: process.env.REFRESH_TOKEN_SECRET!
};

export default config;