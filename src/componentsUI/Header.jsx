import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import UsuarioLogueado from "../components/UsuarioLogueado";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const [SesionIniciada, setSesionIniciada] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const intervalo = setInterval(() => {
      const token = localStorage.getItem("accessToken");
      setSesionIniciada(!!token);
    }, 1000);
    return () => clearInterval(intervalo);
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userLastName");
    toast.info("Sesión cerrada correctamente.");
    setSesionIniciada(false);
    navigate("/");
  };

  const irALogin = () => {
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="top-bar d-flex justify-content-between align-items-center px-4 py-2">
        <div className="logo-area d-flex align-items-center">
          <Link to="/">
            <img
              src="https://static.vecteezy.com/system/resources/previews/026/419/519/large_2x/cart-logo-for-ecommerce-1-free-png.png"
              alt="Logo"
              className="logo me-3"
            />
          </Link>
          {SesionIniciada ? (
            <div className="usuario-logueado clickable" onClick={cerrarSesion}>
              <UsuarioLogueado />
            </div>
          ) : (
            <span className="usuario-logueado clickable" onClick={irALogin}>
              Iniciar Sesion
            </span>
          )}
        </div>
        <button
          className="menu-toggle d-md-none"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <i className="fa-solid fa-bars"></i>
        </button>
        <nav
          className={`nav-links ${menuAbierto ? "d-flex flex-column activo" : "d-none d-md-flex"
            } gap-4`}
        >
          <Link to="/">Inicio</Link>

          {/* Dropdown para Usuarios */}
          <div className="dropdown">
            <button
              className="btn dropdown-toggle nav-link"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ all: "unset", cursor: "pointer" }}
            >
              Usuarios
            </button>
            <ul className="dropdown-menu">
              {SesionIniciada && (
                <li>
                  <Link className="dropdown-item" to="/crearUsuario">
                    Crear Usuario
                  </Link>
                </li>
              )}
              <li>
                <Link className="dropdown-item" to="/buscarUsuario">
                  Buscar usuario
                </Link>
              </li>
            </ul>
          </div>

          <Link to="/listarComentarios">Ir a comentarios</Link>
          {SesionIniciada && (
            <Link to="/dashboard">Ir a dashboard</Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
