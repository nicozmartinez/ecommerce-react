function Producto({ data, agregarAlCarrito }) {
  const { title, image, price } = data;

  return (
    <div className="producto">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>${price}</p>
      <button onClick={() => agregarAlCarrito(data)}>Agregar al carrito</button>
    </div>
  );
}

export default Producto;
