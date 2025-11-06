import { useEffect, useState } from "react";
import {
  PieChart,
  ResponsiveContainer,
  Pie,
  Tooltip,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ComposedChart,
  Line,
} from "recharts";

import "./Graficos.css";

function Graficos() {
  const [data, setData] = useState([]);
  const [mejoresCategorias, setMejoresCategorias] = useState([]);
  const [dataRoles, setDataRoles] = useState([]);
  const [dataGenero, setDataGenero] = useState([]);
  const [dataEdad, setDataEdad] = useState([]);
  const [dataDescuento, setDataDescuento] = useState([]);

  //Categiruas

  const categorias = {
    beauty: "Belleza",
    fragrances: "Perfumes",
    furniture: "Muebles",
    groceries: "Comestibles",
    "home-decoration": "Decoración",
    "kitchen-accessories": "Cocina",
    "skin-care": "Cuidado piel",
  };

  const colors = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#A28CFE",
    "#EF4B4C",
    "#FF66CC",
    "#33CC99",
    "#FF9933",
    "#6699FF",
    "#CCFF33",
    "#9966FF",
    "#FFCCCC",
    "#00CED1",
    "#9370DB",
    "#DC143C",
    "#FFD700",
    "#4682B4",
    "#32CD32",
    "#FF4500",
  ];

  const conteoEdad = {
    "20-29": 0,
    "30-39": 0,
    "40-49": 0,
  };

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=1000")
      .then((res) => res.json())
      .then((json) => {
        const productos = json.products;

        const conteoPorCategoria = {};
        const mejoresPorCategoria = {};
        const descuentoPorCategoria = {};

        productos.forEach((producto) => {
          const categoria = producto.category;

          if (categorias[categoria]) {
            const nombreMostrado = categorias[categoria];

            // Grafico de pastel (cantidad por categoria)
            conteoPorCategoria[nombreMostrado] =
              (conteoPorCategoria[nombreMostrado] || 0) + 1;

            // Grafico de barras (mejor rating por categoria)
            if (
              !mejoresPorCategoria[nombreMostrado] ||
              producto.rating > mejoresPorCategoria[nombreMostrado].rating
            ) {
              mejoresPorCategoria[nombreMostrado] = {
                name: nombreMostrado,
                rating: producto.rating,
              };
            }
            if (
              !descuentoPorCategoria[nombreMostrado] ||
              producto.discountPercentage >
                descuentoPorCategoria[nombreMostrado].discountPercentage
            ) {
              descuentoPorCategoria[nombreMostrado] = {
                name: nombreMostrado,
                discount: producto.discountPercentage,
              };
            }
          }
        });
        const datosPastel = Object.entries(conteoPorCategoria).map(
          ([nombre, cantidad]) => ({
            name: nombre,
            value: cantidad,
          })
        );
        const datosBarra = Object.values(mejoresPorCategoria).map(
          ({ name, rating }) => ({
            name,
            rating,
          })
        );
        console.log("Datos para gráfico de rating:", datosBarra);

        const datosDescuento = Object.values(descuentoPorCategoria).map(
          ({ name, discount }) => ({
            name,
            discount: parseFloat(discount.toFixed(2)),
          })
        );
        setData(datosPastel);
        setMejoresCategorias(datosBarra);
        setDataDescuento(datosDescuento);
      });

    fetch("https://dummyjson.com/users?limit=100")
      .then((res) => res.json())
      .then((json) => {
        const conteoRoles = {};
        const conteoGenero = {};

        json.users.forEach((usuario) => {
          // Contar roles
          const rol = usuario.role;
          conteoRoles[rol] = (conteoRoles[rol] || 0) + 1;

          // Contar generos
          const genero = usuario.gender;
          conteoGenero[genero] = (conteoGenero[genero] || 0) + 1;

          // Conteo de edades
          const edad = usuario.age;
          if (edad < 20) conteoEdad["Menores de 20"]++;
          else if (edad < 30) conteoEdad["20-29"]++;
          else if (edad < 40) conteoEdad["30-39"]++;
          else if (edad < 50) conteoEdad["40-49"]++;
          else conteoEdad["50 o más"]++;
        });
        const datosGraficoRoles = Object.entries(conteoRoles).map(
          ([name, value]) => ({
            name,
            value,
          })
        );
        const datosGraficoGenero = Object.entries(conteoGenero).map(
          ([name, value]) => ({
            name,
            value,
          })
        );
        const datosGraficoEdad = Object.entries(conteoEdad).map(
          ([name, value]) => ({
            name,
            value,
          })
        );
        setDataRoles(datosGraficoRoles);
        setDataGenero(datosGraficoGenero);
        setDataEdad(datosGraficoEdad);
      });
  }, []);

  return (
    <div style={{ width: "100%" }}>
      <div id="contenidoPDF" className="dashboard-layout">
        <div className="col-izquierda">
          <div className="tarjeta" style={{backgroundColor: "#e6f0ff" }}>
            <h2 className="titulo-tarjeta">
              Categorias con mayores descuentos en productos
            </h2>
            <div style={{ width: "100%", height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={dataDescuento} 
                margin={{ top: 20, right: 20, bottom: 50, left: 20 }}
                >
                  <CartesianGrid stroke="#333" />
                  <XAxis
                    dataKey="name"
                    angle={-35}
                    textAnchor="end"
                    interval={0}
                  />
                  <YAxis domain={[0, 100]} unit="%" />
                  <Tooltip />
                 
                  <Bar dataKey="discount" barSize={30} fill="#FFBB28" />
                  <Line
                    type="monotone"
                    dataKey="discount"
                    stroke="#FF8042"
                    strokeWidth={2}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="tarjeta" style={{ backgroundColor: "#e6f0ff" }}>
            <h2 className="titulo-tarjeta">Cantidad de usuarios por rol</h2>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={dataRoles}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label={({ value }) => value}
                  >
                    {dataRoles.map((entry, index) => (
                      <Cell
                        key={`cell-role-${index}`}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-derecha">
          <div className="tarjeta" style={{ backgroundColor: "#e6f0ff" }}>
            <h2 className="titulo-tarjeta">Usuarios por grupo de edad</h2>
            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={dataEdad}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label={({ value }) => value}
                  >
                    {dataEdad.map((entry, index) => (
                      <Cell
                        key={`cell-edad-${index}`}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            </div>
            <div className="tarjeta" style={{ backgroundColor: "#e6f0ff" }}>
              <h2 className="titulo-tarjeta">
                Categorias con productos mejor calificados
              </h2>
              <div style={{ width: "100%", height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mejoresCategorias} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 5]} />
                    <YAxis type="category" dataKey="name" width={150} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="rating" fill="#FF8042" barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>          
        </div>
          <div className="tarjeta" style={{ backgroundColor: "#e6f0ff" }}>
            <h2 className="titulo-tarjetaF">
              Cantidad de productos por categoria
            </h2>
            <div style={{ width: "100%", height: 600 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={data}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    label={({ value }) => value}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    
  );
}
export default Graficos;
