import express from "express";
import dotenv from "dotenv";
import usuariosRoutes from "./routes/usuarios.routes.js";
import { initDB } from "./config/db-config.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(usuariosRoutes);

const PORT = process.env.PORT || 10101;

app.get("/", (req, res) => {
  res.send("¡Bienvenido al microservicio de usuarios!");
});

async function bootstrap() {
  try {
    await initDB();

    app.listen(PORT, () => {
      console.log("Escuchando puerto", PORT);
    });
  } catch (error) {
    console.error("No se pudo iniciar el microservicio:", error);
    process.exit(1);
  }
}

void bootstrap();
