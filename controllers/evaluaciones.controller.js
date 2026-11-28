const db = require('../config/db');

// Obtener todas las evaluaciones
exports.obtenerEvaluaciones = async (req, res) => {
    try {

        const [rows] = await db.query(`
            SELECT
                e.id_evaluacion,
                e.id_curso,
                e.titulo,
                e.descripcion,
                e.porcentaje_aprobacion,
                e.estado,
                c.titulo AS curso
            FROM evaluacion e
            LEFT JOIN curso c
                ON e.id_curso = c.id_curso
        `);

        res.json(rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Obtener evaluación por ID
exports.obtenerEvaluacion = async (req, res) => {
    try {

        const [rows] = await db.query(
            'SELECT * FROM evaluacion WHERE id_evaluacion = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Evaluación no encontrada'
            });
        }

        res.json(rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Crear evaluación
exports.crearEvaluacion = async (req, res) => {
    try {

        const {
            id_curso,
            titulo,
            descripcion,
            porcentaje_aprobacion,
            estado
        } = req.body;

        const [resultado] = await db.query(
            `INSERT INTO evaluacion
            (
                id_curso,
                titulo,
                descripcion,
                porcentaje_aprobacion,
                estado
            )
            VALUES (?, ?, ?, ?, ?)`,
            [
                id_curso,
                titulo,
                descripcion,
                porcentaje_aprobacion,
                estado
            ]
        );

        res.status(201).json({
            mensaje: 'Evaluación creada correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Actualizar evaluación
exports.actualizarEvaluacion = async (req, res) => {
    try {

        const {
            id_curso,
            titulo,
            descripcion,
            porcentaje_aprobacion,
            estado
        } = req.body;

        await db.query(
            `UPDATE evaluacion
            SET
                id_curso = ?,
                titulo = ?,
                descripcion = ?,
                porcentaje_aprobacion = ?,
                estado = ?
            WHERE id_evaluacion = ?`,
            [
                id_curso,
                titulo,
                descripcion,
                porcentaje_aprobacion,
                estado,
                req.params.id
            ]
        );

        res.json({
            mensaje: 'Evaluación actualizada correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }
};

// Eliminar evaluación
exports.eliminarEvaluacion = async (req, res) => {
    try {

        await db.query(
            'DELETE FROM evaluacion WHERE id_evaluacion = ?',
            [req.params.id]
        );

        res.json({
            mensaje: 'Evaluación eliminada correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }
};