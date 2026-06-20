import  config  from "../config/index.js";
import {Redis} from "ioredis";

const redis = new Redis(config.Redis_URL as string);
export default redis;