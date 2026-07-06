import { useState } from "react";
import "../styles/Testimonios.css";

type Testimonio = {
  id: number;
  nombre: string;
  ci: string;
  celular: string;
  mensaje: string;
};

function Testimonios() {
  const [lista, setLista] = useState<Testimonio[]>([]);
  const [form, setForm] = useState<Testimonio>({
    id: 0,
    nombre: "",
    ci: "",
    celular: "",
    mensaje: "",
  });

  const [editando, setEditando] = useState(false);
  

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const agregar = () => {
    if (!form.nombre || !form.mensaje) return;

    setLista([...lista, { ...form, id: Date.now() }]);
    limpiar();
  };

  const editar = (t: Testimonio) => {
    setForm(t);
    setEditando(true);
  };

  const actualizar = () => {
    setLista(lista.map((t) => (t.id === form.id ? form : t)));
    limpiar();
  };

  const eliminar = (id: number) => {
    setLista(lista.filter((t) => t.id !== id));
  };

  const limpiar = () => {
    setForm({ id: 0, nombre: "", ci: "", celular: "", mensaje: "" });
    setEditando(false);
  };

  return (
    <div className="testimonios">
      {/* IZQUIERDA */}
      <div className="formulario">
        <h2>Deja tu Testimonio</h2>

        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          name="ci"
          placeholder="CI"
          value={form.ci}
          onChange={handleChange}
        />
        <input
          name="celular"
          placeholder="Celular"
          value={form.celular}
          onChange={handleChange}
        />
        <textarea
          name="mensaje"
          placeholder="Escribe tu testimonio"
          value={form.mensaje}
          onChange={handleChange}
        />

        {!editando ? (
          <button onClick={agregar}>Agregar</button>
        ) : (
          <button onClick={actualizar}>Actualizar</button>
        )}
      </div>

      {/* DERECHA */}
      <div className="lista">
        <h2>Testimonios</h2>

        {lista.length === 0 && <p>No hay testimonios aún</p>}

        {lista.map((t) => (
          <div className="card" key={t.id}>
            <h4>{t.nombre}</h4>
            <small>CI: {t.ci} | Cel: {t.celular}</small>
            <p>{t.mensaje}</p>

            <div className="acciones">
              <button onClick={() => editar(t)}>Editar</button>
              <button onClick={() => eliminar(t.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Testimonios;