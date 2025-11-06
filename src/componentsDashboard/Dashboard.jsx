import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Graficos from "../components/Graficos";
import "react-toastify/dist/ReactToastify.css";
import "./Dashboar.css";

const Dashboard = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    // Cargar usuarios
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsuarios(data.users);
      })
      .catch(() => toast.error("Error al cargar usuarios"));

    // Cargar productos
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProductos(data.products);
      })
      .catch(() => toast.error("Error al cargar productos"));
  }, []);

  const totalDisponibles = productos.filter((p) => p.stock > 0).length;
  const totalNoDisponibles = productos.filter((p) => p.stock === 0).length;
  const totalProductos = productos.length;

  const porcentajeDisponibles =
    totalProductos > 0
      ? ((totalDisponibles / totalProductos) * 100).toFixed(1)
      : 0;
  const porcentajeNoDisponibles = 100 - porcentajeDisponibles;

  return (
    <div className="dashboard">
      <div id="contenidoPDF">
        {/* Encabezado */}
        <header className="dashboard-header">
          <h1>Bienvenido/a a la sección del Dashboard</h1>

          <p>Visualización general de usuarios y productos</p>
        </header>

        {/* Fila principal: Izquierda (info) + Derecha (filtros) */}
        <div className="dashboard-fila">
          <div className="dashboard-fila vertical">
            <div className="dashboard-col fullwidth">
              <div className="tarjetas">
                <div className="tarjeta">
                  <strong>Total de Usuarios:</strong> {usuarios.length}
                </div>
                <div className="tarjeta">
                  <strong>Total de Productos:</strong> {totalProductos}
                </div>
              </div>

            </div>
          </div>
          {/* Sección de Gráficos */}
          <Graficos />

          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
