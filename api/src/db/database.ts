import { Pool } from "pg";

export const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'hanameet-bdd',
  password: 'hanameet1234',
  database: 'hanameet',
});

pool.on("connect", () => {
  console.log("Nouvelle connexion PostgreSQL établie");
});
