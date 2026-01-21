const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        
        const authHeader = req.header('Authorization');
        
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Acceso denegado. No se proporcionó token de autenticación.'
            });
        }

        
        const token = authHeader.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Token no válido. Use el formato: Bearer <token>'
            });
        }

       
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        
        req.user = decoded;
        
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'El token ha expirado. Por favor inicie sesión nuevamente.'
            });
        }
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                message: 'Token inválido. Por favor inicie sesión nuevamente.'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Error al verificar la autenticación',
            error: error.message
        });
    }
};

module.exports = authMiddleware;