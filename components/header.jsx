import { useState } from "react";

function Header({ carritoCount, toggleCarrito }) {
  const [busqueda, setBusqueda] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert("Buscando: " + busqueda);
  };

  return (
    <header className="header">
      <div className="logo">🎮 Joy Boy Store</div>

      <form onSubmit={handleSearch} className="buscador">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="acciones">
        <span className="usuario">👤</span>
        <div className="carrito" onClick={toggleCarrito}>
          🛒 {carritoCount > 0 && <span className="contador">{carritoCount}</span>}
        </div>
      </div>
    </header>
  );
}

export default Header;
