import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventario from "./pages/Inventario";
import Historial from "./pages/Historial";
import Movimientos from "./pages/Movimientos";

import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN SIN LAYOUT */}
        <Route path="/" element={<Login />} />

        {/* 🔥 TODAS LAS DEMÁS CON LAYOUT */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/inventario"
          element={
            <Layout>
              <Inventario />
            </Layout>
          }
        />

        <Route
          path="/historial"
          element={
            <Layout>
              <Historial />
            </Layout>
          }
        />

        <Route
          path="/movimientos"
          element={
            <Layout>
              <Movimientos />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;