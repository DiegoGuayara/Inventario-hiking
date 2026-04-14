import type { UsuarioDTO } from "../DTO/usuario.dto.js";
import { initDB } from "../config/db-config.js";

export class UsuariosRepository {
  static async createUsuario(usuario: UsuarioDTO) {
    const db = await initDB();

    const query = `
            INSERT INTO usuarios (nombre, email, password)
            VALUES (?, ?, ?)
        `;

    const values = [usuario.nombre, usuario.email, usuario.password];

    const [result]: any = await db.execute(query, values);

    return result;
  }

  static async verificarEmail(email: string) {
    const db = await initDB();

    const query = `
            SELECT * FROM usuarios WHERE email = ?
        `;
    const [rows]: any = await db.execute(query, [email]);

    return rows.length > 0 ? rows[0] : null;
  }
}
