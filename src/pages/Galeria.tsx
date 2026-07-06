import "../styles/Galeria.css";

// Imágenes de productos
import ropero from "../assets/img/ropero.png";
import silla from "../assets/img/silla.png";
import mesa from "../assets/img/mesa.png";
import cama from "../assets/img/cama.png";

// Imágenes de trabajo
import trabajando from "../assets/img/trabajando.png";
import entregando from "../assets/img/entregando.png";
import reparando from "../assets/img/reparando.png";

type ImagenGaleria = {
  nombre: string;
  imagen: string;
};

const imagenes: ImagenGaleria[] = [
  { nombre: "Ropero", imagen: ropero },
  { nombre: "silla", imagen: silla },
  { nombre: "Mesa", imagen: mesa },
  { nombre: "Cama", imagen: cama },
  { nombre: "Trabajando", imagen: trabajando },
  { nombre: "Entrega de Mueble", imagen: entregando },
  { nombre: "Reparación", imagen: reparando },
];

function Galeria() {
  return (
    <div className="galeria-page">
      <h2>Galería</h2>

      <div className="galeria-grid">
        {imagenes.map((item, index) => (
          <div key={index} className="galeria-item">
            <img src={item.imagen} alt={item.nombre} />
            <p>{item.nombre}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Galeria;