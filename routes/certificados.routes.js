const express = require('express');
const router = express.Router();

const controller = require('../controllers/certificados.controller');

router.get(
    '/certificados',
    controller.obtenerCertificados
);

router.get(
    '/certificados/:id',
    controller.obtenerCertificado
);

router.post(
    '/certificados',
    controller.crearCertificado
);

router.put(
    '/certificados/:id',
    controller.actualizarCertificado
);

router.delete(
    '/certificados/:id',
    controller.eliminarCertificado
);

module.exports = router;