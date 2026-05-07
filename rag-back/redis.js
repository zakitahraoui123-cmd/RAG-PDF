import {createClient} from "redis";
import { configDotenv } from "dotenv";

env.config()

export const client = await createClient({
    url: "redis://REDIS_HOST:REDIS_PORT",

})
  .on("error", (err) => console.log("Redis Client Error", err))
  .connect();