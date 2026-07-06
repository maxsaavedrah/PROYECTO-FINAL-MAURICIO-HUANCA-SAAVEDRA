import { useState } from "react";
import "../styles/Caracterizar.css";

// imágenes
import blanca from "../assets/img/blanca.png";
import pino from "../assets/img/pino.png";
import cedro from "../assets/img/cedro.png";
import qrWhatsapp from "../assets/img/qr-whatsapp.png";

type Madera = {
  nombre: string;
  descripcion: string;
  precio: string;
  imagen: string;
};

const maderas: Record<string, Madera> = {
  blanca: {
    nombre: "Madera Blanca",
    descripcion: "Es la opción más económica. Ideal para muebles sencillos.",
    precio: "Económica",
    imagen: blanca,
  },
  pino: {
    nombre: "Madera de Pino",
    descripcion: "Calidad media, buena resistencia y buen acabado.",
    precio: "Precio medio",
    imagen: pino,
  },
  cedro: {
    nombre: "Madera de Cedro",
    descripcion:
      "La más cara y la más garantizada. Alta durabilidad y excelente acabado.",
    precio: "Alta gama",
    imagen: cedro,
  },
};

function Caracterizar() {
  const [seleccion, setSeleccion] = useState<string>("");

  return (
    <div className="caracterizar-page">
      <div className="caracterizar-contenido">

        {/* IZQUIERDA */}
        <div className="lado-izquierdo">
          <h2>Caracterizar Mueble</h2>

          <div className="selector">
            <label>Ver madera:</label>
            <select onChange={(e) => setSeleccion(e.target.value)}>
              <option value="">-- Seleccione una madera --</option>
              <option value="blanca">Madera Blanca</option>
              <option value="pino">Madera de Pino</option>
              <option value="cedro">Madera de Cedro</option>
            </select>
          </div>

          {seleccion && (
            <div className="resultado">
              <img
                src={maderas[seleccion].imagen}
                alt={maderas[seleccion].nombre}
              />
              <h3>{maderas[seleccion].nombre}</h3>
              <p>{maderas[seleccion].descripcion}</p>
              <span className="precio">
                {maderas[seleccion].precio}
              </span>
            </div>
          )}
        </div>

        {/* DERECHA */}
        <div className="lado-derecho">
          <h3>Medidas de su mueble</h3>
          <p>
            Envíenos las medidas exactas de su mueble y le cotizamos
            según el tipo de madera seleccionada.
          </p>

          <a
            href="https://wa.me/59163693717"
            target="_blank"
            className="btn-whatsapp"
          >
            Contactar por WhatsApp
          </a>
        </div>
          <div className="qr-whatsapp">
    <p>O escanee el QR:</p>
    <img src={qrWhatsapp} alt="QR WhatsApp Business" />
  </div>

      </div>
    </div>
  );
}

export default Caracterizar;