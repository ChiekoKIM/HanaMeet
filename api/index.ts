import { pool } from "./infrastructures/typeorm/database";

async function main() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Connexion PostgreSQL réussie !");
  } catch (error) {
    console.error("Erreur de connexion :", error);
  }
}

main();
