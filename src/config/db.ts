//1.- IMPORTS - dotenv para leer variables de entorno.
import { configDotenv } from "dotenv";
import { Pool } from "pg";

//2.-EJECUTAR dotenv
configDotenv();

//3.- POOL DE CONEXIONES - PG
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

export default pool;
