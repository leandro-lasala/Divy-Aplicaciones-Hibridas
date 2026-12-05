
// En local queda vacío y usa el proxy de Vite; en producción es la URL de Render
const URL_API = `${import.meta.env.VITE_API_URL || ""}/api/gastos`;

// **************** Centraliza la lectura del usuario guardado para asociar sus gastos ****************
function usuarioLogueado() {
  return JSON.parse(localStorage.getItem("usuario"));
}



// **************** Obtiene los gastos visibles para el usuario actual ****************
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

// **************** Busca un gasto puntual para completar el formulario de edición ****************
export async function obtenerGasto(id) {
  const respuesta = await fetch(`${URL_API}/${id}`);
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// **************** Envía un gasto nuevo y lo vincula con quien inició sesión ****************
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

// **************** Guarda los cambios del gasto seleccionado ****************
export async function editarGasto(id, descripcion, monto, categoria) {
  const respuesta = await fetch(`${URL_API}/${id}?usuario=${usuarioLogueado()._id}`, {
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

// **************** Elimina de la API el gasto indicado ****************
export async function eliminarGasto(id) {
  const respuesta = await fetch(`${URL_API}/${id}?usuario=${usuarioLogueado()._id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    const resultado = await respuesta.json();
    throw new Error(resultado.mensaje);
  }
}
