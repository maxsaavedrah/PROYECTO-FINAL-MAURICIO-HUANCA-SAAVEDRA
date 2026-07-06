import "../styles/Servicios.css";

const whatsappLink =
  "https://wa.me/59163693717";

const servicios = [
  {
    titulo: "Muebles a Medida",
    descripcion: "Fabricación personalizada según medidas, espacio y necesidad del cliente.",
  },
  {
    titulo: "Reparación de Muebles",
    descripcion: "Restauración, refuerzo y arreglo de muebles dañados.",
  },
  {
    titulo: "Asesoramiento para diseñar tu mueble",
    descripcion: "Te ayudamos a elegir medidas, tipo de madera y diseño ideal.",
  },
  {
    titulo: "Mantenimiento de Muebles",
    descripcion: "Pulido, barnizado y cuidado para mayor durabilidad.",
  },
  {
    titulo: "Entrega e Instalación",
    descripcion: "Entrega segura e instalación del mueble en tu domicilio.",
  },
];

function Servicios() {
  return (
    <div className="servicios-page">
      <div className="overlay">
        <h2>Servicios</h2>

        <div className="servicios-grid">
          {servicios.map((servicio, index) => (
            <div key={index} className="servicio-card">
              <h3>{servicio.titulo}</h3>
              <p>{servicio.descripcion}</p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Consultar por WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Servicios;