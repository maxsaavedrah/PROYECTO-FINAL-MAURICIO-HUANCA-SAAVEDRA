import { useState } from "react";
import "../styles/Nosotros.css";

// IMÁGENES
import img1 from "../assets/img/portada.png";
import img2 from "../assets/img/taller2.png";
import img3 from "../assets/img/taller3.png";

type Slide = {
  imagen: string;
  titulo: string;
  texto: string;
};

const slides: Slide[] = [
  {
    imagen: img1,
    titulo: "Nuestra Carpintería",
    texto:
      "Somos una carpintería ubicada en Potosí - Bolivia, dedicada a la fabricación de muebles de madera de alta calidad, combinando experiencia y dedicación artesanal.",
  },
  {
    imagen: img2,
    titulo: "Trabajo Artesanal",
    texto:
      "Realizamos muebles a medida como roperos, camas, mesas y cocinas, utilizando maderas seleccionadas y cuidando cada detalle del acabado.",
  },
  {
    imagen: img3,
    titulo: "Compromiso y Calidad",
    texto:
      "Nuestro compromiso es ofrecer muebles duraderos, funcionales y estéticos, adaptados a las necesidades y gustos de cada cliente.",
  },
];

function Nosotros() {
  const [index, setIndex] = useState(0);

  const anterior = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const siguiente = () => {
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="nosotros-page">
      <div className="nosotros-card">
        {/* IMAGEN */}
        <div className="nosotros-img">
          <img src={slides[index].imagen} alt={slides[index].titulo} />
        </div>

        {/* TEXTO */}
        <div className="nosotros-texto">
          <h2>{slides[index].titulo}</h2>
          <p>{slides[index].texto}</p>

          <div className="controles">
            <button onClick={anterior}>&lt;</button>
            <button onClick={siguiente}>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nosotros;