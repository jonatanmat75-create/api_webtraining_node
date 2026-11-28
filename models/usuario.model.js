const db = require('../config/db');

class Usuario {

    static async obtenerTodos() {

        const [rows] = await db.query(`
            SELECT
                id_usuario,
                id_empresa,
                id_rol,
                nombres,
                apellidos,
                documento,
                correo,
                estado
            FROM usuario
            ORDER BY id_usuario DESC
        `);

        return rows;
    }

    static async login(correo, contrasena) {

        const [rows] = await db.query(`
            SELECT
                id_usuario,
                id_empresa,
                id_rol,
                nombres,
                apellidos,
                documento,
                correo,
                estado
            FROM usuario
            WHERE correo = ?
            AND contrasena = ?
        `,
        [correo, contrasena]);

        return rows;
    }

    static async crear(
        nombres,
        apellidos,
        documento,
        correo,
        contrasena
    ) {

        const [result] = await db.query(`
            INSERT INTO usuario
            (
                id_empresa,
                id_rol,
                nombres,
                apellidos,
                documento,
                correo,
                contrasena,
                estado
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            1,
            1,
            nombres,
            apellidos,
            documento,
            correo,
            contrasena,
            1
        ]);

        return result;
    }

    static async actualizar(
        id,
        nombres,
        apellidos,
        documento,
        correo,
        estado
    ) {

        const [result] = await db.query(`
            UPDATE usuario
            SET
                nombres = ?,
                apellidos = ?,
                documento = ?,
                correo = ?,
                estado = ?
            WHERE id_usuario = ?
        `,
        [
            nombres,
            apellidos,
            documento,
            correo,
            estado,
            id
        ]);

        return result;
    }

    static async eliminar(id) {

        const [result] = await db.query(`
            DELETE FROM usuario
            WHERE id_usuario = ?
        `,
        [id]);

        return result;
    }

}

module.exports = Usuario;