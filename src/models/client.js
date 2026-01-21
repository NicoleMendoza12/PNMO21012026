const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true,
        minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
        maxlength: [100, 'El nombre no puede exceder 100 caracteres']
    },
    apellido: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
        trim: true,
        minlength: [2, 'El apellido debe tener al menos 2 caracteres'],
        maxlength: [100, 'El apellido no puede exceder 100 caracteres']
    },
    telefono: {
        type: String,
        required: [true, 'El teléfono es obligatorio'],
        trim: true,
        validate: {
            validator: function(v) {
                return /^[0-9]{8,15}$/.test(v);
            },
            message: 'El teléfono debe contener entre 8 y 15 dígitos numéricos'
        }
    },
    direccion: {
        type: String,
        required: [true, 'La dirección es obligatoria'],
        trim: true,
        minlength: [5, 'La dirección debe tener al menos 5 caracteres'],
        maxlength: [200, 'La dirección no puede exceder 200 caracteres']
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,
        trim: true,
        lowercase: true,
        validate: {
            validator: function(v) {
                return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v);
            },
            message: 'Por favor ingrese un email válido'
        }
    }
}, {
    timestamps: true,
    versionKey: false
});


clientSchema.index({ email: 1 });

module.exports = mongoose.model('Client', clientSchema);