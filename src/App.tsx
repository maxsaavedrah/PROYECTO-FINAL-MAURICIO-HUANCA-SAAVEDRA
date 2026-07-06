import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Contacto from "./pages/Contacto";
import Caracterizar from "./pages/Caracterizar";
import Ubicacion from "./pages/Ubicacion";
import Galeria from "./pages/Galeria";
import Servicios from "./pages/Servicios";
import Nosotros from "./pages/Nosotros";
import Testimonios from "./pages/Testimonios";
import ApiPage from "./pages/ApiPage";

function App() {
  return (
    <BrowserRouter>
      {/* Menú visible en todas las páginas */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/caracterizar" element={<Caracterizar />} />
        <Route path="/ubicacion" element={<Ubicacion />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/testimonios" element={<Testimonios />} />
        <Route path="/api" element={<ApiPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;