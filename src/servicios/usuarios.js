// Llamadas a la API de usuarios

const URL_API = `${import.meta.env.VITE_API_URL || ""}/api/usuarios`;

// *******************listar usuarios (solo lo usa el admin)**********************
export async function obtenerUsuarios() {
  const respuesta = await fetch(URL_API);
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}

// *******************registrar usuario**********************
export async function registrarUsuario(nombre, email, clave) {
  const respuesta = await fetch(URL_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, email, clave }), // el rol queda "cliente" por defecto
  });
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.mensaje);
  }

  return resultado.datos;
}