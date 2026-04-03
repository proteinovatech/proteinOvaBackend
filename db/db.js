import {Pool} from 'pg'
import dotenv from 'dotenv'

dotenv.config()



const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
 
async function connectDB() {
  try {
    
    await pool.connect()
    
    console.log("Database is connected");
  } catch (error) {
    console.error("Database connection error:", error);
  }
}

connectDB();

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

export default pool;