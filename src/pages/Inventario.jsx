import { useEffect, useState } from "react";
import API from "../services/api";

export default function Inventario() {
  const [productos, setProductos] = useState([]);

  const obtener = async () => {
    try {
      const res = await API.get("/inventario");

      const ordenados = res.data.sort((a, b) =>
        a.codigo.localeCompare(b.codigo)
      );

      setProductos(ordenados);
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 NUEVO: EXPORTAR EXCEL
  const descargarExcel = async () => {
    try {
      const res = await API.get("/exportar-excel", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "reporte_inventario.xlsx");
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.log(error);
      alert("Error al descargar Excel");
    }
  };

  useEffect(() => {
    obtener();
  }, []);

  return (
    <div style={styles.container}>
      
      {/* 🔥 BOTÓN NUEVO */}
      <div style={{ marginBottom: 15 }}>
        <button style={styles.btnExcel} onClick={descargarExcel}>
          Descargar Excel
        </button>
      </div>

      <div style={styles.table}>
        <div style={styles.header}>
          <span>Código</span>
          <span>Producto</span>
          <span>Stock</span>
          <span>Estado</span>
        </div>

        {productos.map((p) => (
          <div key={p.codigo} style={styles.row}>
            <span>{p.codigo}</span>
            <span>{p.nombre}</span>
            <span>{p.stock}</span>

            <span>
              <span
                style={{
                  ...styles.badge,
                  background: p.stock < 5 ? "#ffebee" : "#e8f5e9",
                  color: p.stock < 5 ? "#c62828" : "#2e7d32",
                }}
              >
                {p.stock < 10 ? "Stock Bajo" : "Disponible"}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 10,
  },

  // 🔥 NUEVO
  btnExcel: {
    background: "#1976d2",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },

  table: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  header: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr 1fr",
    fontWeight: "bold",
    padding: 10,
    color: "#555",
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr 1fr",
    padding: 15,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    alignItems: "center",
  },

  badge: {
    padding: "5px 10px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "bold",
  },
};