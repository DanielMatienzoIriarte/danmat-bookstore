import { createClient } from 'redis';
import config from "../config/config";

const redisURL = config.REDIS_URL as string;

const redisClient = createClient({
  url: redisURL
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));

(async () => {
  await redisClient.connect();
})();

export default redisClient;