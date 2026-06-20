import config from "../config/index.js";
import { Redis } from "ioredis";
const redis = new Redis(config.Redis_URL);
export default redis;
//# sourceMappingURL=redis_config.js.map