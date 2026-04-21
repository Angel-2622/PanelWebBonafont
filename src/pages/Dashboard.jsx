import { useEffect, useState } from "react";
import API from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [productos, setProductos] = useState([]);

  const obtener = async () => {
    try {
      const [dash, inv] = await Promise.all([
        API.get("/dashboard"),
        API.get("/inventario"),
      ]);

      setData(dash.data);
      setProductos(inv.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    obtener();

    //AUTO REFRESH cada 5 segundos
    const interval = setInterval(() => {
      obtener();
    }, 5000);

    //REFRESH cuando vuelves a la pestaña
    const handleFocus = () => {
      obtener();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  if (!data) return <h2>Cargando...</h2>;

  //PARA GRÁFICAS
  const barData = [
    { name: "Entradas", valor: data.entradas_hoy },
    { name: "Salidas", valor: data.salidas_hoy },
  ];

  const stockBajo = productos.filter((p) => p.stock < 5).length;
  const stockOk = productos.length - stockBajo;

  const pieData = [
    { name: "Stock Bajo", value: stockBajo },
    { name: "Stock OK", value: stockOk },
  ];

  return (
    <div>
      {/*KPIs */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <p>Productos</p>
          <h2>{data.total_productos}</h2>
        </div>

        <div style={styles.card}>
          <p>Stock Bajo</p>
          <h2 style={{ color: data.stock_bajo > 0 ? "#F44336" : "#4CAF50" }}>
            {data.stock_bajo}
          </h2>
        </div>

        <div style={styles.card}>
          <p>Entradas Hoy</p>
          <h2 style={{ color: "#4CAF50" }}>{data.entradas_hoy}</h2>
        </div>

        <div style={styles.card}>
          <p>Salidas Hoy</p>
          <h2 style={{ color: "#FF9800" }}>{data.salidas_hoy}</h2>
        </div>
      </div>

      {/*GRÁFICAS */}
      <div style={styles.charts}>
        <div style={styles.chartBox}>
          <h3>Movimientos del día</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="valor" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartBox}>
          <h3>Estado del Inventario</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" label>
                <Cell fill="#F44336" />
                <Cell fill="#4CAF50" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/*INVENTARIO */}
      <h3 style={{ marginTop: 20 }}>Inventario</h3>

      <div style={styles.inventoryGrid}>
        {productos.map((p) => (
          <div key={p.codigo} style={styles.productCard}>
            <h4>{p.nombre}</h4>
            <p>{p.codigo}</p>

            <span
              style={{
                ...styles.badge,
                background: p.stock < 5 ? "#ffebee" : "#e8f5e9",
                color: p.stock < 5 ? "#c62828" : "#2e7d32",
              }}
            >
              Stock: {p.stock}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 15,
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },
  charts: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
    marginTop: 20,
  },
  chartBox: {
    background: "#fff",
    padding: 15,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },
  inventoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 15,
    marginTop: 10,
  },
  productCard: {
    background: "#fff",
    padding: 15,
    borderRadius: 10,
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  badge: {
    display: "inline-block",
    marginTop: 10,
    padding: "5px 10px",
    borderRadius: 20,
    fontWeight: "bold",
  },
};