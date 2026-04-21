import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await API.post("/login", { username, password });

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (error) {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Inventra AI</h1>
        <p style={styles.subtitle}>Sistema inteligente de inventario</p>

        <input
          style={styles.input}
          placeholder="Usuario"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.btn} onClick={login}>
          Iniciar sesión
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#2196F3,#21CBF3)",
  },

  card: {
    background: "#fff",
    padding: 30,
    borderRadius: 15,
    width: 320,
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  },

  title: {
    marginBottom: 5,
  },

  subtitle: {
    marginBottom: 20,
    color: "#777",
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },

  btn: {
    width: "100%",
    padding: 12,
    background: "#2196F3",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontWeight: "bold",
  },
};