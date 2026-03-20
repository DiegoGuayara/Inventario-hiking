import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 10101;

app.get("/", (req, res) => {
  res.send("¡Bienvenido al microservicio de usuarios!");
});

app.listen(PORT, () => {
  console.log("Escuchando puerto", PORT);
});
