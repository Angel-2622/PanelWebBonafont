import { useEffect, useState } from "react";
import API from "../services/api";

export default function Historial() {
  const [entradas, setEntradas] = useState([]);
  const [salidas, setSalidas] = useState([]);

  useEffect(() => {
    API.get("/entradas").then(res => setEntradas(res.data));
    API.get("/salidas").then(res => setSalidas(res.data));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.column}>
        <h3>Entradas</h3>

        {entradas.map(e => (
          <div key={e.id} style={styles.card}>
            <p><strong>{e.nombre}</strong></p>
            <p>Cantidad: {e.cantidad}</p>
            <span style={styles.green}>{e.fecha}</span>
          </div>
        ))}
      </div>

      <div style={styles.column}>
        <h3>Salidas</h3>

        {salidas.map(s => (
          <div key={s.id} style={styles.card}>
            <p><strong>{s.nombre}</strong></p>
            <p>Cantidad: {s.cantidad}</p>
            <span style={styles.red}>{s.fecha}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
  },

  column: {
    background: "#fff",
    padding: 15,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  card: {
    borderBottom: "1px solid #eee",
    padding: 10,
  },

  green: {
    color: "#4CAF50",
    fontSize: 12,
  },

  red: {
    color: "#F44336",
    fontSize: 12,
  },
};