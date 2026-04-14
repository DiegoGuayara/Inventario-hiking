import { UsuariosRepository } from "../repository/usuarios.repository.js";
import type { UsuarioDTO } from "../DTO/usuario.dto.js";
import type { Request, Response } from "express";
import { hashPassword } from "../helpers/bcryptjs.helper.js";

export class UsuariosController {
  static async crearUsuario(req: Request, res: Response) {
    try {
      const { nombre, email, password } = req.body;

      const emailExistente = await UsuariosRepository.verificarEmail(email);
      if (emailExistente) {
        return res.status(400).json({
          message: "Este usuario ya está registrado",
        });
      }

      const hashedPassword = await hashPassword(password);

      const usuarioDTO: UsuarioDTO = {
        nombre,
        email,
        password: hashedPassword,
      };

      const result = await UsuariosRepository.createUsuario(usuarioDTO);

      res.status(201).json({
        message: "Usuario creado exitosamente",
        data: result,
      });
    } catch (error) {
      console.error("Error al crear usuario:", error);
      res.status(500).json({
        message: "Error al crear usuario",
        error: error instanceof Error ? error.message : "Error desconocido",
      });
    }
  }
}
