import { useState, useEffect } from "react";
import Producto from "../components/producto.jsx";


function Inicio({ agregarAlCarrito }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch(() => {
        setError("Error al cargar los productos");
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="productos-grid">
      {productos.map((p) => (
        <Producto key={p.id} data={p} agregarAlCarrito={agregarAlCarrito} />
      ))}
    </div>
  );
}

export default Inicio;
