const db = require('../config/db');

exports.obtenerCursos = async (req, res) => {
    const [rows] = await db.query('SELECT * FROM cursos');
    res.json(rows);
};

exports.obtenerCurso = async (req, res) => {
    const [rows] = await db.query(
        'SELECT * FROM cursos WHERE id = ?',
        [req.params.id]
    );

    res.json(rows[0]);
};

exports.crearCurso = async (req, res) => {
    const { nombre, descripcion, duracion, estado } = req.body;

    await db.query(
        `INSERT INTO cursos
        (nombre, descripcion, duracion, estado)
        VALUES (?, ?, ?, ?)`,
        [nombre, descripcion, duracion, estado]
    );

    res.json({
        mensaje: 'Curso creado correctamente'
    });
};

exports.actualizarCurso = async (req, res) => {

    const { nombre, descripcion, duracion, estado } = req.body;

    await db.query(
        `UPDATE cursos
         SET nombre=?,
             descripcion=?,
             duracion=?,
             estado=?
         WHERE id=?`,
        [
            nombre,
            descripcion,
            duracion,
            estado,
            req.params.id
        ]
    );

    res.json({
        mensaje: 'Curso actualizado'
    });
};

exports.eliminarCurso = async (req, res) => {

    await db.query(
        'DELETE FROM cursos WHERE id=?',
        [req.params.id]
    );

    res.json({
        mensaje: 'Curso eliminado'
    });
};