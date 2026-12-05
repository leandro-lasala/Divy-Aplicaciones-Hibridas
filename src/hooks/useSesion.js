import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export function useSesion() {
  const navigate = useNavigate();

  // **************** Recupera la sesión guardada para identificar al usuario actual ****************
  const [usuario] = useState(() =>
    JSON.parse(localStorage.getItem("usuario"))
  );

  // **************** Las páginas que usan este hook requieren una sesión iniciada ****************
  useEffect(() => {
    if (!usuario) {
      navigate("/login", { replace: true });
    }
  }, [usuario, navigate]);

  // **************** Al salir, limpia la sesión local y vuelve a la pantalla de ingreso ****************
  function cerrarSesion() {
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return { cerrarSesion, usuario };
}