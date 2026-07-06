import { useState } from "react";
import "../styles/Productos.css";

// IMÁGENES
import ropero from "../assets/img/ropero.png";
import cocina from "../assets/img/silla.png";
import mesa from "../assets/img/mesa.png";
import cama from "../assets/img/cama.png";
import escritorio from "../assets/img/escritorio.png";
import estante from "../assets/img/estante.png";
import puerta from "../assets/img/puerta.png";
import ventana from "../assets/img/ventana.png";

const productos = [
  { id: 1, nombre: "Ropero de Madera", descripcion: "Ropero artesanal.", imagen: ropero },
  { id: 2, nombre: "Mueble de Cocina", descripcion: "Diseño moderno.", imagen: cocina },
  { id: 3, nombre: "Mesa de Comedor", descripcion: "Madera maciza.", imagen: mesa },
  { id: 4, nombre: "Cama de Madera", descripcion: "Cama resistente.", imagen: cama },
  { id: 5, nombre: "Escritorio", descripcion: "Ideal para oficina.", imagen: escritorio },
  { id: 6, nombre: "Estante", descripcion: "Decorativo.", imagen: estante },
  { id: 7, nombre: "Puerta", descripcion: "Alta resistencia.", imagen: puerta },
  { id: 8, nombre: "Ventana", descripcion: "Acabado fino.", imagen: ventana },
];

function Productos() {
  // 🔑 estado para imagen seleccionada
  const [imagenActiva, setImagenActiva] = useState<string | null>(null);

  return (
    <div className="productos-page">
      <h2>Nuestros Productos</h2>

      <div className="productos-grid">
        {productos.map((producto) => (
          <div className="producto-card" key={producto.id}>
            <img
              src={producto.imagen}
              alt={producto.nombre}
              onClick={() => setImagenActiva(producto.imagen)}
            />
            <h3>{producto.nombre}</h3>
            <p>{producto.descripcion}</p>
          </div>
        ))}
      </div>

      {/* MODAL IMAGEN */}
      {imagenActiva && (
        <div className="modal" onClick={() => setImagenActiva(null)}>
          <span className="cerrar">✕</span>
          <img className="modal-img" src={imagenActiva} alt="Vista completa" />
        </div>
      )}
    </div>
  );
}

export default Productos;