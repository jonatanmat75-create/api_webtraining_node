const express = require('express');
const router = express.Router();
const controller = require('../controllers/evaluaciones.controller');

router.get('/evaluaciones', controller.obtenerEvaluaciones);
router.get('/evaluaciones/:id', controller.obtenerEvaluacion);
router.post('/evaluaciones', controller.crearEvaluacion);
router.put('/evaluaciones/:id', controller.actualizarEvaluacion);
router.delete('/evaluaciones/:id', controller.eliminarEvaluacion);

module.exports = router;