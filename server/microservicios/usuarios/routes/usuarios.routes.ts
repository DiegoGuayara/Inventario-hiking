import { UsuariosController } from "../controllers/usuarios.controller.js";
import { Router } from "express";

const router = Router()

router.post("/crearUsuarios", UsuariosController.crearUsuario);

export default router;