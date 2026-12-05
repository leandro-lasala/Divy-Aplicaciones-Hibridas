// **************** Reúne las llamadas que la interfaz necesita para gestionar usuarios ****************

const URL_API = `${import.meta.env.VITE_API_URL || ""}/api/usuarios`;

// **************** Lista los usuarios para la vista de administración ****************
export async function obtenerUsuarios() {
  const respuesta = await fetch(URL_API);
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// **************** Crea una cuenta nueva con los datos del formulario ****************
export async function registrarUsuario(nombre, email, clave) {
  const respuesta = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, email, clave }), // el rol queda "integrante" por defecto
  });
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}