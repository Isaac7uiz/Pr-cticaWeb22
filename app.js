import express from "express";
import router from "./routes/authRoutes.js";

const app = express();
const puerto = parseInt(process.env.PORT) || 3000;

app.use(express.json());
app.use(router);

// Prueba servidor
//app.get("/", (req, res) => {
    //res.send("¡Hola, mundo!");
//});

app.listen(puerto, () => {
    console.log("Servidor escuchando en el puerto: " + puerto);
});