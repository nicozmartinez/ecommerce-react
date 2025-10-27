import Header from "../components/header.jsx";
import Navbar from "../components/navbar.jsx";
import { useState } from "react";



function Layout({ children, carritoCount, toggleCarrito }) {
  return (
    <>
      <Header carritoCount={carritoCount} toggleCarrito={toggleCarrito} />
      <Navbar />
      <main>{children}</main>
    </>
  );
}

export default Layout;
