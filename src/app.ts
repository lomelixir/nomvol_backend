//1.- IMPORTS
import e from "express";

//2.- INICIALIZACIÓN
const app = e();

//3.- MIDDLEWARES
app.use(e.json());
app.use(e.urlencoded({ extended: true }));

//4.- RUTAS
app.get("/hc", (_req, res) => {
  res.status(200).json({
    success: "ok",
  });
});

//5.- ERRORES

export default app;
