import mysql from "mysql2/promise";

let dbConnection: mysql.Connection | null = null;

export async function initDB() {
  if (dbConnection) {
    return dbConnection;
  }

  try {
    // 1. Conexión sin base de datos
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: ""
    });

    console.log("Conectado a MySQL");

    // 2. Crear base de datos
    await connection.query(`
      CREATE DATABASE IF NOT EXISTS ih_usuarios_db
    `);

    console.log("Base de datos verificada");
    await connection.end();

    // 3. Conexión a la base de datos
    const db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "ih_usuarios_db"
    });

    // 4. Crear tablas
    await db.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Tablas listas 🚀");

    dbConnection = db;

    return db;

  } catch (error) {
    console.error("Error inicializando DB:", error);
    throw error;
  }
}
