import { useState, useEffect } from "react";
import { obtenerGastos, eliminarGasto } from "../servicios/gastos.js";

export function useGastos() {
  const [gastos, setGastos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // **************** Al entrar, carga los gastos y evita actualizar la pantalla si ya se desmontó ****************
  useEffect(() => {
    let activo = true;

    async function cargarGastos() {
      try {
        const datos = await obtenerGastos();

        if (activo) {
          setGastos(datos);
        }
      } catch (error) {
        console.error(error);

        if (activo) {
          setError("No se pudieron cargar los gastos.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarGastos();

    return () => {
      activo = false;
    };
  }, []);

  // **************** Borra el gasto de la API y lo quita de la lista sin volver a cargar todo ****************
  async function manejarEliminar(id) {
    const confirmar = window.confirm("¿Querés eliminar este gasto?");

    if (!confirmar) {
      return;
    }

    try {
      await eliminarGasto(id);

      setGastos((anteriores) =>
        anteriores.filter((gasto) => gasto._id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el gasto.");
    }
  }

  // **************** Estos valores se calculan a partir de la lista actual de gastos ****************
  const totalGastado = gastos.reduce((total, gasto) => {
    return total + Number(gasto.monto);
  }, 0);

  const cantidadGastos = gastos.length;

  return {
    gastos,
    cargando,
    error,
    manejarEliminar,
    totalGastado,
    cantidadGastos,
  };
}