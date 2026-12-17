// import { Pool } from "pg";

// export const pool = new Pool({
//   host: 'localhost',
//   port: 5432,
//   user: 'hanameet-bdd',
//   password: 'hanameet1234',
//   database: 'hanameet',
// });

// pool.on("connect", () => {
//   console.log("Nouvelle connexion PostgreSQL établie");
// });

import { DataSource } from "typeorm";

export const dataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "hanameet-bdd",
  password: "hanameet1234",
  database: "hanameet",
  synchronize: true,
  logging: false,
  entities: ["src/infrastructures/typeorm/entities/*.{ts,js}"],
  migrations: [],
  subscribers: [],
});

