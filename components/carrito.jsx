function Carrito({ carrito, eliminarDelCarrito }) {
  return (
    <div className="carrito-lista">
      <h2>🛒 Carrito</h2>
      {carrito.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        carrito.map((item, i) => (
          <div key={i} className="carrito-item">
            <img src={item.image} alt={item.title} />
            <p>{item.title}</p>
            <button onClick={() => eliminarDelCarrito(item.id)}>Eliminar</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Carrito;
