import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

// Testa a conexão ao iniciar a aplicação
pool.connect()
  .then(client => {
    console.log("✅ PostgreSQL conectado com sucesso!");

    client.release();
  })
  .catch(err => {
    console.error("❌ Erro ao conectar no PostgreSQL");
    console.error(err);
  });