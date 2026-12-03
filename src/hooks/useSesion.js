import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export function useSesion() {
  const navigate = useNavigate();

  // Leo el usuario que guardó el Login (si no hay nada, queda null)
  const [usuario] = useState(() =>
    JSON.parse(localStorage.getItem("usuario"))
  );

  // Si no hay usuario logueado, lo mando al login
  useEffect(() => {
    if (!usuario) {
      navigate("/login", { replace: true });
    }
  }, [usuario, navigate]);

  // Cerrar sesión: borro el usuario guardado y vuelvo al login
  function cerrarSesion() {
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return { cerrarSesion, usuario };
}