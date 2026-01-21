const User = require('../models/user');
const jwt = require('jsonwebtoken');

// Función para generar JWT
const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '24h' }
    );
};

// Registrar nuevo usuario
exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validar que vengan los datos requeridos
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Por favor proporcione username y password'
            });
        }

        // Validar longitud mínima de contraseña
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'La contraseña debe tener al menos 6 caracteres'
            });
        }

        // Verificar si el usuario ya existe
        const userExists = await User.findOne({ username: username.toLowerCase() });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'El nombre de usuario ya está en uso'
            });
        }

        // Crear nuevo usuario
        const user = await User.create({
            username: username.toLowerCase(),
            password
        });

        // Generar token
        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            data: {
                userId: user._id,
                username: user.username,
                token
            }
        });
    } catch (error) {
        // Manejar errores de validación de Mongoose
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al registrar usuario',
            error: error.message
        });
    }
};

// Login de usuario
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validar que vengan los datos
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Por favor proporcione username y password'
            });
        }

        // Buscar usuario (incluir password explícitamente)
        const user = await User.findOne({ username: username.toLowerCase() }).select('+password');
        
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas'
            });
        }

        // Verificar contraseña
        const isPasswordValid = await user.comparePassword(password);
        
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas'
            });
        }

        // Generar token
        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: 'Login exitoso',
            data: {
                userId: user._id,
                username: user.username,
                token
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al iniciar sesión',
            error: error.message
        });
    }
};