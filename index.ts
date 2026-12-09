import app from "./src/app.ts";

function start() {
  try {
    //conectar a db

    const server = app.listen(3000, () => {
      console.log(`Server running http//localhost:${3000}`);
    });
  } catch (error) {
    console.log("ERROR STARTING SERVER", error);
  }
}

start();
