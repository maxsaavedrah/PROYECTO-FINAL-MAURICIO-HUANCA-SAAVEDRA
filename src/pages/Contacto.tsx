
import "../styles/Contacto.css";
function Contacto() {
  return (
    <div className="contacto-container">
      <h2>Contáctanos</h2>

      <div className="contacto-grid">
        {/* INFO */}
        <div className="contacto-info">
          <p><strong>📍 Dirección:</strong> Av. Litoral Esq. Chayanta, Potosí</p>
          <p><strong>📞 Teléfono:</strong> +591 63693717</p>
          <p><strong>📧 Email:</strong> carpinteria@gmail.com</p>
          <p><strong>⏰ Horario:</strong> Lun - Sáb | 8:00 - 18:00</p>

          <a
            href=" https://wa.me/59163693717"
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp"
          >
            💬 Escríbenos por WhatsApp
          </a>
        </div>

        {/* FORM */}
        <form className="contacto-form">
          <input type="text" placeholder="Nombre" required />
          <input type="email" placeholder="Correo" required />
          <input type="tel" placeholder="Teléfono" />
          <textarea placeholder="Mensaje" rows="4"></textarea>
          <button type="submit">Enviar mensaje</button>
        </form>
      </div>
    </div>
  );
}

export default Contacto;