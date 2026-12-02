import Gasto from '../models/gasto.model.js'

class GastoController {
    async getAll(req, res){
        try {
            const gastos = await Gasto.find();
            res.json({ mensaje: 'Listado de gastos', datos: gastos });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async getById(req, res){
        try {
            const id = req.params.gid;
            const gasto = await Gasto.findById(id);

            if( !gasto ){
                return res.status(404).json({ mensaje: 'Gasto no encontrado', datos: {} });
            }
            res.json({ mensaje: 'Gasto', datos: gasto });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async create(req, res){
        try {
            const { descripcion, monto, categoria } = req.body;

            if( !descripcion || !monto ){
                return res.status(400).json({ mensaje: 'Faltan campos obligatorios', datos: {} });
            }

            const gasto = await Gasto.create({ descripcion, monto, categoria });
            res.status(201).json({ mensaje: 'Gasto creado', datos: gasto });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async update(req, res){
        try {
            const id = req.params.gid;
            const { descripcion, monto, categoria } = req.body;

            const gasto = await Gasto.findByIdAndUpdate(
                id,
                { descripcion, monto, categoria },
                { new: true }
            );

            if( !gasto ){
                return res.status(404).json({ mensaje: 'Gasto no encontrado', datos: {} });
            }
            res.json({ mensaje: 'Gasto actualizado', datos: gasto });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
    async delete(req, res){
        try {
            const id = req.params.gid;
            const gasto = await Gasto.findByIdAndDelete(id);

            if( !gasto ){
                return res.status(404).json({ mensaje: 'Gasto no encontrado', datos: {} });
            }
            res.json({ mensaje: `Gasto [ ${id} ] eliminado` });
        } catch (error) {
            console.error(error);
            res.status(500).json({ mensaje: 'Error del Servidor' });
        }
    }
}

export default GastoController