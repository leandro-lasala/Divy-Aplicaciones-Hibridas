import mongoose from "mongoose";

const esquema = mongoose.Schema({
    descripcion: {
        type: String,
        required: true,
        trim: true
    },
    monto: {
        type: Number,
        required: true,
        min: 0
    },
    categoria: {
        type: String,
        default: 'General'
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'usuario'
    },
    creado: {
        type: Date,
        default: Date.now
    }
});

const Gasto = mongoose.model('gasto', esquema);

export default Gasto;