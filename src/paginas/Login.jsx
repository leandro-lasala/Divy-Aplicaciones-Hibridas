import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
import "./Login.css";

function Login() {

  // **************** Pide permiso para mostrar avisos cuando se registra un gasto ****************
  async function solicitarNotificaciones() {
    if (!("Notification" in window)) return;

    if (Notification.permission === "default") {
      await Notification.requestPermission();
    }
  }

  // **************** Guarda los campos y el estado del envío para responder al usuario ****************
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  // **************** Valida el acceso con la API y guarda la sesión antes de abrir el inicio ****************
  async function iniciarSesion(e) {
    e.preventDefault();
    setMensaje("");
    setCargando(true);

       try {
      // Le mando email y clave a mi API
      const respuesta = await fetch(`${import.meta.env.VITE_API_URL || ""}/api/usuarios/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, clave: password }),
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        // 400 o 401: muestro el mensaje que manda el backend
        setMensaje(resultado.mensaje);
      } else {
        // Guardo el usuario (con su rol) para usarlo en las otras páginas
        localStorage.setItem("usuario", JSON.stringify(resultado.datos));
        navigate("/home");
      }
    } catch {
      setMensaje("No se pudo conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  }

  

  return (
    <main className="login">
      <div className="login-onda">
        <svg
          viewBox="0 0 390 180"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0 H390 V70 C290 190 190 100 115 95 C60 90 25 125 0 165 Z"
            fill="var(--celeste)"
          />
        </svg>
      </div>

      <div className="login-contenido">
        <h1>Te damos la bienvenida!</h1>
        <p>Inicia sesión para ingresar a Divy</p>

        <form className="login-formulario" onSubmit={iniciarSesion}>
          <div className="login-campo">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="tuemail@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-campo">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              type="password"
              placeholder="**********"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button onClick={solicitarNotificaciones}  type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Iniciar Sesión"}
            
          </button>

          {mensaje && <p className="login-mensaje">{mensaje}</p>}
        </form>

        <p className="login-registro">
          ¿No tenés una cuenta? <Link to="/registro">REGISTRATE</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
