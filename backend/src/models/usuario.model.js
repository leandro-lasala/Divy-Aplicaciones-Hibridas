import mongoose from 'mongoose';

// **************** Define los datos de cada cuenta y asigna el rol cliente si no se indica otro ****************
const esquema = mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 64
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    clave: {
        type: String,
        required: true
    },
    rol: {
        type: String,
        enum: ['administrador', 'cliente'],
        default: 'cliente'
    },
    creado: {
        type: Date,
        default: Date.now
    }
});

const Usuario = mongoose.model('usuario', esquema);

export default Usuario;