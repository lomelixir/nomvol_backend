import { configDotenv } from "dotenv";
import app from "./src/app.ts";
import pool from "./src/config/db.ts";

//2.- EJECUTAR dotenv
configDotenv();

async function start() {
  try {
    //conectar a db
    await pool.query(`SELECT 1`);

    const server = app.listen(3000, () => {
      console.log(`Server running http//localhost:${3000}`);
    });
  } catch (error) {
    console.log("ERROR STARTING SERVER", error);
  }
}

start();
