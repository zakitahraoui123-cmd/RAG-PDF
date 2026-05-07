import {Pool} from "pg";
import { configDotenv } from "dotenv";
env.config()
const pool =new Pool({
    host :DB_HOST,
    database:DB_DATABASE,
    user:DB_USER,
    port:DB_PORT,
    password:DB_PASS

})

export default pool;

