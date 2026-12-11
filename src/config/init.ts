//1.- IMPORTS
import { configDotenv } from "dotenv";
import pool from "./db";

configDotenv();

//2.- FUNCIÓN PARA CREATE TABLE
async function init() {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS topics (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL UNIQUE,
            description TEXT NOT NULL,
            detail_text TEXT NOT NULL,
            pdf_url TEXT NOT NULL,
            createdAt TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updatedAt TIMESTAMPTZ NOT NULL DEFAULT NOW()
            )
            `);

    console.log("Success creating table");
  } catch (error) {
    console.log("Error creating table", error);
  } finally {
    //script termina y cierra conexiones
    await pool.end();
  }
}

init();
