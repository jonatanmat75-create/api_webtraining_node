require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/db');

const usuariosRoutes = require('./routes/usuarios.routes');
const evaluacionesRoutes = require('./routes/evaluaciones.routes');
const certificadosRoutes = require('./routes/certificados.routes');

const app = express();

console.log('SERVER NUEVO CARGADO');
console.log('CERTIFICADOS CARGADO');
console.log(certificadosRoutes);

app.use(cors());
app.use(express.json());

// ARCHIVOS ESTÁTICOS
app.use(express.static(path.join(__dirname, 'public')));

// PRUEBA DE RUTA
app.get('/test', (req, res) => {
    res.send('FUNCIONA TEST');
});

// PANEL ADMINISTRADOR
app.get('/admin', (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            'public',
            'admin_usuarios.html'
        )
    );
});

// API
app.use('/api', usuariosRoutes);
app.use('/api', evaluacionesRoutes);
app.use('/api', certificadosRoutes);

// PRUEBA MYSQL
app.get('/', async (req, res) => {
    try {

        const [rows] = await db.query(
            'SELECT NOW() AS fecha'
        );

        res.json({
            mensaje: 'API Web Training funcionando',
            servidor_mysql: rows[0].fecha
        });

    } catch (error) {

        console.error('ERROR MYSQL:', error);

        res.status(500).json({
            error: error.message
        });

    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Servidor iniciado en puerto ${PORT}`
    );

    console.log(
        `Administrador: http://localhost:${PORT}/admin`
    );

    console.log(
        `API Usuarios: http://localhost:${PORT}/api/usuarios`
    );

    console.log(
        `API Evaluaciones: http://localhost:${PORT}/api/evaluaciones`
    );

});