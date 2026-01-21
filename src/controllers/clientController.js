const Client = require('../models/client');


exports.createClient = async (req, res) => {
    try {
        const { nombre, apellido, telefono, direccion, email } = req.body;

        
        if (!nombre || !apellido || !telefono || !direccion || !email) {
            return res.status(400).json({
                success: false,
                message: 'Todos los campos son obligatorios: nombre, apellido, telefono, direccion, email'
            });
        }

       
        const client = await Client.create({
            nombre,
            apellido,
            telefono,
            direccion,
            email
        });

        res.status(201).json({
            success: true,
            message: 'Cliente creado exitosamente',
            data: client
        });
    } catch (error) {
        
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'El email ya está registrado en el sistema'
            });
        }

        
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
            message: 'Error al crear cliente',
            error: error.message
        });
    }
};


exports.getAllClients = async (req, res) => {
    try {
        const clients = await Client.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: clients.length,
            data: clients
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener clientes',
            error: error.message
        });
    }
};


exports.getClientById = async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);

        if (!client) {
            return res.status(404).json({
                success: false,
                message: 'Cliente no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: client
        });
    } catch (error) {
       
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'ID de cliente inválido'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al obtener cliente',
            error: error.message
        });
    }
};


exports.updateClient = async (req, res) => {
    try {
        const { nombre, apellido, telefono, direccion, email } = req.body;

        
        if (!nombre && !apellido && !telefono && !direccion && !email) {
            return res.status(400).json({
                success: false,
                message: 'Debe proporcionar al menos un campo para actualizar'
            });
        }

        const client = await Client.findByIdAndUpdate(
            req.params.id,
            { nombre, apellido, telefono, direccion, email },
            { 
                new: true, 
                runValidators: true 
            }
        );

        if (!client) {
            return res.status(404).json({
                success: false,
                message: 'Cliente no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cliente actualizado exitosamente',
            data: client
        });
    } catch (error) {
       
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'El email ya está registrado en el sistema'
            });
        }

        
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'ID de cliente inválido'
            });
        }

        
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
            message: 'Error al actualizar cliente',
            error: error.message
        });
    }
};


exports.deleteClient = async (req, res) => {
    try {
        const client = await Client.findByIdAndDelete(req.params.id);

        if (!client) {
            return res.status(404).json({
                success: false,
                message: 'Cliente no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cliente eliminado exitosamente',
            data: client
        });
    } catch (error) {
        
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'ID de cliente inválido'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al eliminar cliente',
            error: error.message
        });
    }
};