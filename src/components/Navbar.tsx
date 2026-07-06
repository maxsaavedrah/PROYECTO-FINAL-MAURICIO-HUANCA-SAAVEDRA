import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar: React.FC = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">Max & Carpentry</h2>

      {/* BOTÓN HAMBURGUESA */}
      <div
        className="hamburguesa"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        ☰
      </div>

      <ul className={`menu ${menuAbierto ? "activo" : ""}`}>
        <li><Link to="/" onClick={() => setMenuAbierto(false)}>Inicio</Link></li>
        <li><Link to="/productos" onClick={() => setMenuAbierto(false)}>Productos</Link></li>
        <li><Link to="/caracterizar" onClick={() => setMenuAbierto(false)}>Caracterizar</Link></li>
        <li><Link to="/galeria" onClick={() => setMenuAbierto(false)}>Galería</Link></li>
        <li><Link to="/servicios" onClick={() => setMenuAbierto(false)}>Servicios</Link></li>
        <li><Link to="/nosotros" onClick={() => setMenuAbierto(false)}>Nosotros</Link></li>
        <li><Link to="/testimonios" onClick={() => setMenuAbierto(false)}>Testimonios</Link></li>
        <li><Link to="/ubicacion" onClick={() => setMenuAbierto(false)}>Ubicación</Link></li>
        <li><Link to="/contacto" onClick={() => setMenuAbierto(false)}>Contacto</Link></li>
        <li><Link to="/api" onClick={() => setMenuAbierto(false)}>API</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;