import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../layout/layout.jsx";
import Inicio from "../pages/inicio.jsx";
import Moda from "../pages/moda.jsx";
import ProductoDetalle from "../components/producto-detalle.jsx";
import { useState } from "react";
import Carrito from "../components/carrito.jsx";


function App() {
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const toggleCarrito = () => {
    setMostrarCarrito(!mostrarCarrito);
  };

  return (
    <BrowserRouter>
      <Layout carritoCount={carrito.length} toggleCarrito={toggleCarrito}>
        {mostrarCarrito && (
          <Carrito carrito={carrito} eliminarDelCarrito={eliminarDelCarrito} />
        )}
        <Routes>
          <Route
            path="/"
            element={<Inicio agregarAlCarrito={agregarAlCarrito} />}
          />
          <Route path="/moda" element={<Moda />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;