const db = require('../config/db');

// Obtener todos los certificados
exports.obtenerCertificados = async (req, res) => {
    try {

        const [rows] = await db.query(`
            SELECT
                c.id_certificado,
                c.id_usuario,
                c.id_curso,
                c.codigo_certificado,
                c.fecha_emision,
                c.estado,
                CONCAT(
                    u.nombres,
                    ' ',
                    u.apellidos
                ) AS usuario,
                cu.titulo AS curso
            FROM certificado c
            LEFT JOIN usuario u
                ON c.id_usuario = u.id_usuario
            LEFT JOIN curso cu
                ON c.id_curso = cu.id_curso
        `);

        res.json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: 'Error al consultar certificados',
            detalle: error.message
        });

    }
};

// Obtener certificado por ID
exports.obtenerCertificado = async (req, res) => {
    try {

        const [rows] = await db.query(
            `SELECT *
             FROM certificado
             WHERE id_certificado = ?`,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Certificado no encontrado'
            });
        }

        res.json(rows[0]);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Crear certificado
exports.crearCertificado = async (req, res) => {
    try {

        const {
            id_usuario,
            id_curso,
            codigo_certificado,
            fecha_emision,
            estado
        } = req.body;

        const [resultado] = await db.query(
            `INSERT INTO certificado
            (
                id_usuario,
                id_curso,
                codigo_certificado,
                fecha_emision,
                estado
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                id_usuario,
                id_curso,
                codigo_certificado,
                fecha_emision,
                estado
            ]
        );

        res.status(201).json({
            mensaje: 'Certificado creado correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Actualizar certificado
exports.actualizarCertificado = async (req, res) => {
    try {

        const {
            id_usuario,
            id_curso,
            codigo_certificado,
            fecha_emision,
            estado
        } = req.body;

        await db.query(
            `UPDATE certificado
             SET
                 id_usuario = ?,
                 id_curso = ?,
                 codigo_certificado = ?,
                 fecha_emision = ?,
                 estado = ?
             WHERE id_certificado = ?`,
            [
                id_usuario,
                id_curso,
                codigo_certificado,
                fecha_emision,
                estado,
                req.params.id
            ]
        );

        res.json({
            mensaje: 'Certificado actualizado correctamente'
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Eliminar certificado
exports.eliminarCertificado = async (req, res) => {
    try {

        await db.query(
            'DELETE FROM certificado WHERE id_certificado = ?',
            [req.params.id]
        );

        res.json({
            mensaje: 'Certificado eliminado correctamente'
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }
};