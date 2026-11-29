import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:dashaden22@localhost:5432/wt_lab12",
});

export default pool;