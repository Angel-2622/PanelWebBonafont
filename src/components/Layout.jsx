import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const getTitle = () => {
    if (location.pathname.includes("dashboard")) return "Dashboard";
    if (location.pathname.includes("inventario")) return "Inventario";
    if (location.pathname.includes("historial")) return "Historial";
    if (location.pathname.includes("movimientos")) return "Movimientos";
    return "Panel";
  };

  return (
    <div>
      /*HEADER */
      <div style={styles.header}>
        <button onClick={() => setOpen(true)} style={styles.menuBtn}>
          ☰
        </button>
        <h3>{getTitle()}</h3>
      </div>

      /* OVERLAY */
      {open && (
        <div style={styles.overlay} onClick={() => setOpen(false)} />
      )}

      /* SIDEBAR */
      <div style={{ ...styles.sidebar, left: open ? 0 : -260 }}>
        <div>
          <h2 style={{ marginBottom: 25 }}>Inventra AI</h2>

          <Link to="/dashboard" onClick={() => setOpen(false)} style={styles.link}>
            Dashboard
          </Link>

          <Link to="/inventario" onClick={() => setOpen(false)} style={styles.link}>
            Inventario
          </Link>

          <Link to="/historial" onClick={() => setOpen(false)} style={styles.link}>
            Historial
          </Link>

          <Link to="/movimientos" onClick={() => setOpen(false)} style={styles.link}>
            Movimientos
          </Link>
        </div>

        
        <button onClick={logout} style={styles.logout}>
          Cerrar sesión
        </button>
      </div>

      <div style={styles.content}>{children}</div>
    </div>
  );
}

const styles = {
  header: {
    height: 60,
    background: "linear-gradient(90deg,#1976D2,#2196F3)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 100,
  },

  menuBtn: {
    fontSize: 22,
    marginRight: 15,
    background: "transparent",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  },

  sidebar: {
    position: "fixed",
    top: 0,
    width: 260,
    height: "100%",
    background: "#121212",
    color: "#fff",
    padding: 20,
    transition: "0.3s",
    zIndex: 101,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  link: {
    display: "block",
    textDecoration: "none",
    color: "#fff",
    padding: "12px 15px",
    marginBottom: 10,
    borderRadius: 10,
    fontSize: 16,
    background: "rgba(255,255,255,0.05)",
    transition: "0.2s",
  },

  overlay: {
    position: "fixed",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    zIndex: 99,
  },

  content: {
    marginTop: 60,
    padding: 20,
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  logout: {
    background: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: 12,
    borderRadius: 10,
    fontWeight: "bold",
  },
};