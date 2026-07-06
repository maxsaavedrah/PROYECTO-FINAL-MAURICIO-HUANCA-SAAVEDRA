import { useEffect, useState } from "react";
import "../styles/Clima.css";

// 👉 imagen de portada
import portada from "../assets/img/portada-clima.png";

type ClimaData = {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
};

function Api() {
  const [clima, setClima] = useState<ClimaData | null>(null);

  useEffect(() => {
    fetch(
      "https://api.openweathermap.org/data/2.5/weather?q=Potosi,BO&units=metric&lang=es&appid=03f29d9e09e4f17d096cfad29039e018"
    )
      .then((res) => res.json())
      .then((data) => setClima(data))
      .catch((error) => console.error("Error al cargar clima:", error));
  }, []);

  return (
    <section
      className="portada-api"
      style={{ backgroundImage: `url(${portada})` }}
    >
      <div className="portada-overlay">
        <h1>Clima en Tiempo Real</h1>
        <p className="subtitulo">Potosí - Bolivia</p>

        {!clima ? (
          <p className="cargando">Cargando clima...</p>
        ) : (
          <div className="clima clima-portada">
            <h2>{clima.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`}
              alt="clima"
            />

            <p>
              <strong>Temperatura:</strong> {clima.main.temp} °C
            </p>
            <p>
              <strong>Estado:</strong> {clima.weather[0].description}
            </p>
            <p>
              <strong>Humedad:</strong> {clima.main.humidity} %
            </p>
            <p>
              <strong>Viento:</strong> {clima.wind.speed} km/h
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Api;