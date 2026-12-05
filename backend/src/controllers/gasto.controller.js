import Gasto from "../models/gasto.model.js";
import Usuario from "../models/usuario.model.js";

class GastoController {
    // **************** Devuelve los gastos permitidos según el rol del usuario que consulta ****************
    async getAll(req, res) {
    try {
      // 1. React me manda el id del usuario logueado: /api/gastos?usuario=ID
      const idUsuario = req.query.usuario;

      if (!idUsuario) {
        return res.status(400).json({ mensaje: "Falta el usuario", datos: [] });
      }

      // 2. Busco ese usuario para saber su rol
      const usuario = await Usuario.findById(idUsuario);

      if (!usuario) {
        return res.status(404).json({ mensaje: "Usuario no encontrado", datos: [] });
      }

      // 3. Admin: todos los gastos. Cliente: solo los suyos
      const filtro = usuario.rol === "administrador" ? {} : { usuario: idUsuario };

      const gastos = await Gasto.find(filtro).populate("usuario", "nombre email");
      res.json({ mensaje: "Listado de gastos", datos: gastos });
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: "Error del Servidor" });
    }
  }

  // **************** Busca un gasto por su id e incluye datos básicos de quien lo creó ****************
  async getById(req, res) {
    try {
      const id = req.params.gid;
      const gasto = await Gasto.findById(id).populate('usuario', 'nombre email');

      if (!gasto) {
        return res
          .status(404)
          .json({ mensaje: "Gasto no encontrado", datos: {} });
      }
      res.json({ mensaje: "Gasto", datos: gasto });
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: "Error del Servidor" });
    }
  }

  // **************** Valida los datos mínimos y registra un gasto nuevo ****************
  async create(req, res) {
    try {
      const { descripcion, monto, categoria, usuario } = req.body;

      if( !descripcion || !monto ){
    return res.status(400).json({ mensaje: 'Faltan campos obligatorios', datos: {} });
      }
      const gasto = await Gasto.create({ descripcion, monto, categoria, usuario });

      res.status(201).json({ mensaje: "Gasto creado", datos: gasto });
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: "Error del Servidor" });
    }
  }

  // **************** Actualiza los campos del gasto y devuelve el documento actualizado ****************
  async update(req, res) {
    try {
      const id = req.params.gid;
      const { descripcion, monto, categoria, usuario } = req.body;

      const gasto = await Gasto.findByIdAndUpdate(
        id,
        { descripcion, monto, categoria, usuario },
        { new: true },
      );

      if (!gasto) {
        return res
          .status(404)
          .json({ mensaje: "Gasto no encontrado", datos: {} });
      }
      res.json({ mensaje: "Gasto actualizado", datos: gasto });
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: "Error del Servidor" });
    }
  }

  // **************** Elimina el gasto solicitado y avisa si no existía ****************
  async delete(req, res) {
    try {
      const id = req.params.gid;
      const gasto = await Gasto.findByIdAndDelete(id);

      if (!gasto) {
        return res
          .status(404)
          .json({ mensaje: "Gasto no encontrado", datos: {} });
      }
      res.json({ mensaje: `Gasto [ ${id} ] eliminado` });
    } catch (error) {
      console.error(error);
      res.status(500).json({ mensaje: "Error del Servidor" });
    }
  }
}

export default GastoController;
