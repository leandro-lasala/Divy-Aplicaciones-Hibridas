import Usuario from '../models/usuario.model.js'

class UsuarioController {
    async getAll(req, res){
        try {
            const usuarios = await Usuario.find().select('-clave');
            res.json({ mensaje: 'Listado de usuarios', datos: usuarios });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }

        async login(req, res){
        try {
            // 1. Saco email y clave de lo que mandó React
            const { email, clave } = req.body;

            // 2. Si falta alguno, corto acá (400 = pedido mal hecho)
            if( !email || !clave ){
                return res.status(400).json({ mensaje: 'Faltan email o clave', datos: {} });
            }

            // 3. Busco en Mongo el usuario con ese email
            const usuario = await Usuario.findOne({ email });

            // 4. Si no existe o la clave no coincide (401 = no autorizado)
            if( !usuario || usuario.clave !== clave ){
                return res.status(401).json({ mensaje: 'Email o clave incorrectos', datos: {} });
            }

            // 5. Todo bien: devuelvo el usuario SIN la clave, con su rol
            res.json({
                mensaje: 'Login correcto',
                datos: { _id: usuario._id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }

    async getById(req, res){
        try {
            const id = req.params.uid;
            const usuario = await Usuario.findById(id).select('-clave');

            if( !usuario ){
                return res.status(404).json({ mensaje: 'Usuario no encontrado', datos: {} });
            }
            res.json({ mensaje: 'Datos del usuario', datos: usuario });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async create(req, res){
        try {
            const { nombre, email, clave, rol } = req.body;

            if( !nombre || !email || !clave ){
                return res.status(400).json({ mensaje: 'Faltan campos obligatorios', datos: {} });
            }

            const usuario = await Usuario.create({ nombre, email, clave, rol });
            res.status(201).json({ mensaje: 'Usuario creado', datos: usuario });
        } catch (error) {
            if( error.code === 11000 ){
                return res.status(400).json({ mensaje: 'El email ya está registrado', datos: {} });
            }
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async update(req, res){
        try {
            const id = req.params.uid;
            const { nombre, email, clave, rol } = req.body;

            const usuario = await Usuario.findByIdAndUpdate(
                id,
                { nombre, email, clave, rol },
                { new: true }
            ).select('-clave');

            if( !usuario ){
                return res.status(404).json({ mensaje: 'Usuario no encontrado', datos: {} });
            }
            res.json({ mensaje: 'Usuario actualizado', datos: usuario });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async delete(req, res){
        try {
            const id = req.params.uid;
            const usuario = await Usuario.findByIdAndDelete(id);

            if( !usuario ){
                return res.status(404).json({ mensaje: 'Usuario no encontrado', datos: {} });
            }
            res.json({ mensaje: 'Usuario eliminado' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
}

export default UsuarioController