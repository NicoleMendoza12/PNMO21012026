require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require('./src/config/database');
const authRoutes = require('./src/routes/authRoutes');
const clientRoutes = require('./src/routes/clientRoutes');


const app = express();


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


connectDB();


app.use('/api/auth', authRoutes);
app.use('/api/clients', clientRoutes);


app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API PNMO201202 - Sistema de Gestión de Clientes',
        version: '1.0.0',
        endpoints: {
            autenticacion: {
                register: {
                    method: 'POST',
                    url: '/api/auth/register',
                    acceso: 'Público',
                    body: {
                        username: 'string',
                        password: 'string (mín. 6 caracteres)'
                    }
                },
                login: {
                    method: 'POST',
                    url: '/api/auth/login',
                    acceso: 'Público',
                    body: {
                        username: 'string',
                        password: 'string'
                    }
                }
            },
            clientes: {
                crear: {
                    method: 'POST',
                    url: '/api/clients',
                    acceso: 'Privado (requiere token JWT)',
                    headers: { Authorization: 'Bearer <token>' },
                    body: {
                        nombre: 'string',
                        apellido: 'string',
                        telefono: 'string (8-15 dígitos)',
                        direccion: 'string',
                        email: 'string (formato válido)'
                    }
                },
                obtenerTodos: {
                    method: 'GET',
                    url: '/api/clients',
                    acceso: 'Privado (requiere token JWT)'
                },
                obtenerPorId: {
                    method: 'GET',
                    url: '/api/clients/:id',
                    acceso: 'Privado (requiere token JWT)'
                },
                actualizar: {
                    method: 'PUT',
                    url: '/api/clients/:id',
                    acceso: 'Privado (requiere token JWT)'
                },
                eliminar: {
                    method: 'DELETE',
                    url: '/api/clients/:id',
                    acceso: 'Privado (requiere token JWT)'
                }
            }
        },
        nota: 'Todas las rutas de clientes requieren autenticación JWT'
    });
});


app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada',
        path: req.originalUrl
    });
});


app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error : {}
    });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`--- Servidor PNMO201202 Iniciado ---`);
    console.log(`Puerto: ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log(`Entorno: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Base de datos: MongoDB`);
    console.log(`-------------------------------------`);
});

module.exports = app;