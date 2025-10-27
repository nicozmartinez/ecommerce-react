import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";



function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProducto(data);
        setCargando(false);
      })
      .catch(() => {
        setError("Error al cargar el producto");
        setCargando(false);
      });
  }, [id]);

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;
  if (!producto) return null;

  return (
    <div className="producto-detalle">
      <img src={producto.image} alt={producto.title} />
      <h2>{producto.title}</h2>
      <p>${producto.price}</p>
      <p>{producto.description}</p>
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ProductoDetalle;
