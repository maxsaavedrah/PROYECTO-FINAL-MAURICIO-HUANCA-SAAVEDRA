import "../styles/Ubicacion.css";

function Ubicacion() {
  return (
    <div className="ubicacion-page">
      <div className="ubicacion-overlay">
        <h1>📍 Nuestra Ubicación</h1>
        <p>
          Nos encontramos en la ciudad de <strong>Potosí - Bolivia</strong>.
          Visítanos o contáctanos para diseñar tu mueble ideal.
        </p>

        <div className="mapa-container">
          <iframe
            title="Ubicación Carpintería"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.078940659202!2d-65.75552692516098!3d-19.581118427538705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f94f19211d083b%3A0xcff50cf36d0ec794!2sFarmacorp!5e0!3m2!1ses-419!2sbo!4v1783123079962!5m2!1ses-419!2sbo"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className="info-extra">
          <p>📞 WhatsApp: <strong>+591 7659855</strong></p>
          <p>🕒 Horarios: Lunes a Sábado – 8:00 a 18:00</p>
        </div>
      </div>
    </div>
  );
}

export default Ubicacion;