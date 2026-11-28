const express = require('express');
const router = express.Router();
const controller = require('../controllers/cursos.controller');

router.get('/cursos', controller.obtenerCursos);
router.get('/cursos/:id', controller.obtenerCurso);
router.post('/cursos', controller.crearCurso);
router.put('/cursos/:id', controller.actualizarCurso);
router.delete('/cursos/:id', controller.eliminarCurso);

module.exports = router;