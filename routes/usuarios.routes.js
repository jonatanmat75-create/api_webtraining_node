const express = require('express');
const router = express.Router();

const controller = require('../controllers/usuarios.controller');

console.log(controller);

router.get('/usuarios', controller.obtenerUsuarios);
router.post('/usuarios', controller.crearUsuario);
router.put('/usuarios/:id', controller.actualizarUsuario);
router.delete('/usuarios/:id', controller.eliminarUsuario);
router.post('/login', controller.login);

module.exports = router;