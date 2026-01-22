import { useState } from "react";

export const WheatherApp = () => {
  const urlBase = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "6411b9071fea783d1ad78963ec7f8e0b";

  const [ciudad, setCiudad] = useState("");
  const [dataClima, setDataClima] = useState(null);
  const difKelvin = 273.15;

  const handleCanbioCiudad = (e) => {
    setCiudad(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ciudad.length > 0) fetchClima();
  };

  const fetchClima = async () => {
    try {
      const response = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}`);
      const data = await response.json();
      setDataClima(data);
    } catch {
      console.error("Error al obtener los datos del clima" + data);
    }
  };

  return (
    <div className="container">
      <h1>Aplicacion del clima</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={ciudad} onChange={handleCanbioCiudad} />
        <button type="submit">Buscar</button>
      </form>
      {dataClima && (
        <div>
          <h2>{dataClima.name}</h2>
          <p>Temperatura: {parseInt(dataClima.main.temp - difKelvin)}°C</p>
          <p>Condición meteorológica: {dataClima.weather[0].description}</p>
          <img
            src={`http://openweathermap.org/img/wn/${dataClima.weather[0].icon}.png`}
            alt="Icono del clima"
          />
        </div>
      )}
    </div>
  );
};
