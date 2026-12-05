
// En local queda vacío y usa el proxy de Vite; en producción es la URL de Render
const URL_API = `${import.meta.env.VITE_API_URL || ""}/api/gastos`;

// Saco el usuario logueado que guardó el Login
function usuarioLogueado() {
  return JSON.parse(localStorage.getItem("usuario"));
}



// *******************traer un gasto**********************
export async function obtenerGastos() {
  const usuario = usuarioLogueado();
  if (!usuario) return []; // sin sesión no pido nada

  const respuesta = await fetch(`${URL_API}?usuario=${usuario._id}`);
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// *******************traer un gasto**********************
export async function obtenerGasto(id) {
  const respuesta = await fetch(`${URL_API}/${id}`);
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// *******************crear gasto**********************
export async function crearGasto(descripcion, monto, categoria) {
  const respuesta = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      descripcion,
      monto,
      categoria,
      usuario: usuarioLogueado()._id, // el gasto queda a nombre de quien lo crea
    }),
  });
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// *******************editar gasto**********************
export async function editarGasto(id, descripcion, monto, categoria) {
  const respuesta = await fetch(`${URL_API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ descripcion, monto, categoria }),
  });
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// *******************eliminar gasto**********************
export async function eliminarGasto(id) {
  const respuesta = await fetch(`${URL_API}/${id}`, { method: "DELETE" });

  if (!respuesta.ok) {
    throw new Error("No se pudo eliminar el gasto");
  }
}