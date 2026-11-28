const Usuario = require('../models/usuario.model');

exports.obtenerUsuarios = async (req, res) => {

    try {

        const usuarios =
            await Usuario.obtenerTodos();

        res.json(usuarios);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

exports.login = async (req, res) => {

    try {

        const {
            correo,
            contrasena
        } = req.body;

        if (!correo || !contrasena) {

            return res.status(400).json({
                success: false,
                mensaje: 'Correo y contraseña son obligatorios'
            });

        }

        const usuario =
            await Usuario.login(
                correo,
                contrasena
            );

        if (usuario.length === 0) {

            return res.status(401).json({
                success: false,
                mensaje: 'Credenciales incorrectas'
            });

        }

        res.json({
            success: true,
            usuario: usuario[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

exports.crearUsuario = async (req, res) => {

    try {

        console.log(
            'BODY RECIBIDO:',
            req.body
        );

        const {
            nombres,
            apellidos,
            documento,
            correo,
            contrasena
        } = req.body;

        if (
            !nombres ||
            !apellidos ||
            !documento ||
            !correo ||
            !contrasena
        ) {

            return res.status(400).json({
                success: false,
                mensaje: 'Todos los campos son obligatorios'
            });

        }

        const resultado =
            await Usuario.crear(
                nombres,
                apellidos,
                documento,
                correo,
                contrasena
            );

        res.status(201).json({
            success: true,
            mensaje: 'Usuario creado correctamente',
            id_usuario: resultado.insertId
        });

    } catch (error) {

        console.error(
            'ERROR CREAR USUARIO:',
            error
        );

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

exports.actualizarUsuario = async (req, res) => {

    try {

        const id =
            req.params.id;

        const {
            nombres,
            apellidos,
            documento,
            correo,
            estado
        } = req.body;

        await Usuario.actualizar(
            id,
            nombres,
            apellidos,
            documento,
            correo,
            estado
        );

        res.json({
            success: true,
            mensaje: 'Usuario actualizado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

exports.eliminarUsuario = async (req, res) => {

    try {

        const id =
            req.params.id;

        await Usuario.eliminar(id);

        res.json({
            success: true,
            mensaje: 'Usuario eliminado correctamente'
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};