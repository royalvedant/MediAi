import { Redis } from "ioredis";

// Use a fallback config if absolute required, here pretending local redis
const redisConfig = {
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: parseInt(process.env.REDIS_PORT || '6379'),
};

const redis = new Redis(redisConfig);

redis.on("error", (err) => {
    console.warn("Redis connection warning (Expected if no local redis running):", err.message);
});

export default redis;
