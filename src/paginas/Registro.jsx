import { Link } from "react-router";
import "./Registro.css";
import { useState } from "react";
import { useNavigate } from "react-router";
import { registrarUsuario } from "../servicios/usuarios.js";

function Registro() {

  // **************** Guarda lo que se escribe y controla el resultado del registro ****************
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  // **************** Crea la cuenta y, si todo sale bien, dirige al usuario al inicio de sesión ****************
    async function manejarRegistro(e) {
    e.preventDefault();
    setMensaje("");
    setCargando(true);

    try {
      await registrarUsuario(nombre, email, password);
      setMensaje("¡Cuenta creada! Ya podés iniciar sesión.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMensaje(error.message); // ej: "El email ya está registrado"
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="registro">
      <div className="registro-onda">
        <svg
          viewBox="0 0 390 180"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0 H390 V70 C290 190 190 100 115 95 C60 90 25 125 0 165 Z"
            fill="var(--amarillo)"
          />
        </svg>
      </div>

      <div className="registro-contenido">
        <h1>Te damos la bienvenida!</h1>
        <p>Crea tu cuenta para ingresar a Divy</p>

        <form  className="registro-formulario" onSubmit={manejarRegistro}>
          <div className="registro-campo">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              placeholder="Mica"
              autoComplete="name"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="registro-campo">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="micarollo98@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="registro-campo">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              placeholder="**********"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={cargando}>
            {cargando ? "Creando..." : "Crear"}
          </button>

          {mensaje && <p className="registro-mensaje">{mensaje}</p>}
        </form>

        <p className="registro-login">
          Ya tenés una cuenta? <Link to="/login">INICIA SESION</Link>
        </p>
      </div>
    </main>
  );
}

export default Registro;
