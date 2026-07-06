import { useNavigate } from "react-router-dom";
import portada from "../assets/img/portada.png";
import "../styles/Home.css";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      className="portada"
      style={{ backgroundImage: `url(${portada})` }}
    >
      <div className="portada-contenido">
       

        <button
          className="btn-productos"
          onClick={() => navigate("/productos")}
        >
          Ver productos
        </button>
      </div>
    </div>
  );
};

export default Home;