import { useState, useEffect } from "react";
import API from "../services/api";

export default function Movimientos() {
  const [codigo, setCodigo] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [file, setFile] = useState(null);

  const [productos, setProductos] = useState([]);
  const [sugerencias, setSugerencias] = useState([]);

  // 🔥 CARGAR INVENTARIO
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await API.get("/inventario");
        setProductos(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    obtenerProductos();
  }, []);

  // 🔥 FILTRAR SUGERENCIAS
  const buscarProducto = (valor) => {
    setCodigo(valor);

    if (valor === "") {
      setSugerencias([]);
      return;
    }

    const filtrados = productos.filter(
      (p) =>
        p.codigo.includes(valor) ||
        p.nombre.toLowerCase().includes(valor.toLowerCase())
    );

    setSugerencias(filtrados.slice(0, 5)); // solo 5 resultados
  };

  // 🔥 SELECCIONAR SUGERENCIA
  const seleccionarProducto = (p) => {
    setCodigo(p.codigo);
    setSugerencias([]);
  };

  //SALIDA
  const registrarSalida = async () => {
    await API.post("/salida", {
      codigo,
      cantidad: Number(cantidad),
    });

    setCodigo("");
    setCantidad("");
    alert("Salida registrada");
  };

  //ENTRADA MANUAL
  const registrarEntradaManual = async () => {
    await API.post("/entrada-manual", {
      codigo,
      cantidad: Number(cantidad),
    });

    setCodigo("");
    setCantidad("");
    alert("Entrada manual registrada");
  };

  //PDF
  const seleccionarArchivo = (e) => {
    setFile(e.target.files[0]);
  };

  const subirPDF = async () => {
    if (!file) return alert("Selecciona un PDF");

    const formData = new FormData();
    formData.append("file", file);

    await API.post("/read-pdf", formData);

    setFile(null);
    alert("Entrada registrada");
  };

  return (
    <div style={styles.container}>
      <h2>Movimientos</h2>

      <div style={styles.grid}>
        {/*SALIDAS */}
        <div style={styles.card}>
          <h3>Salida</h3>

          <div style={{ position: "relative" }}>
            <input
              style={styles.input}
              placeholder="Código o nombre"
              value={codigo}
              onChange={(e) => buscarProducto(e.target.value)}
            />

            {/* 🔥 SUGERENCIAS */}
            {sugerencias.length > 0 && (
              <div style={styles.suggestions}>
                {sugerencias.map((p) => (
                  <div
                    key={p.codigo}
                    style={styles.suggestionItem}
                    onClick={() => seleccionarProducto(p)}
                  >
                    <strong>{p.codigo}</strong> - {p.nombre}
                  </div>
                ))}
              </div>
            )}
          </div>

          <input
            style={styles.input}
            placeholder="Cantidad"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />

          <button style={styles.btnSalida} onClick={registrarSalida}>
            Registrar salida
          </button>
        </div>

        {/* ENTRADAS */}
        <div style={styles.card}>
          <h3>Entrada por PDF</h3>

          <input type="file" onChange={seleccionarArchivo} />

          <button style={styles.btnEntrada} onClick={subirPDF}>
            Subir PDF
          </button>

          {/* 🔥 ENTRADA MANUAL */}
          <h3 style={{ marginTop: 20 }}>Entrada manual</h3>

          <div style={{ position: "relative" }}>
            <input
              style={styles.input}
              placeholder="Código o nombre"
              value={codigo}
              onChange={(e) => buscarProducto(e.target.value)}
            />

            {sugerencias.length > 0 && (
              <div style={styles.suggestions}>
                {sugerencias.map((p) => (
                  <div
                    key={p.codigo}
                    style={styles.suggestionItem}
                    onClick={() => seleccionarProducto(p)}
                  >
                    <strong>{p.codigo}</strong> - {p.nombre}
                  </div>
                ))}
              </div>
            )}
          </div>

          <input
            style={styles.input}
            placeholder="Cantidad"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />

          <button style={styles.btnEntrada} onClick={registrarEntradaManual}>
            Registrar entrada manual
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {},

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
  },

  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  input: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },

  suggestions: {
    position: "absolute",
    top: 45,
    left: 0,
    right: 0,
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: 6,
    maxHeight: 150,
    overflowY: "auto",
    zIndex: 10,
  },

  suggestionItem: {
    padding: 10,
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },

  btnSalida: {
    marginTop: 15,
    background: "#F44336",
    color: "#fff",
    padding: 10,
    border: "none",
    borderRadius: 6,
  },

  btnEntrada: {
    marginTop: 15,
    background: "#4CAF50",
    color: "#fff",
    padding: 10,
    border: "none",
    borderRadius: 6,
  },
};