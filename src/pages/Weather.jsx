import React, { useState } from 'react'

const Weather = () => {

  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const API_KEY = import.meta.env.VITE_API_KEY;
  const getWeather = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );
    const result = await res.json();
    setData(result);
  };
  return (
     <div className="weather">
      <h1>Weather</h1>
      <input
        type="text"
        placeholder="Enter your city"
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Search</button>
      {data && (
        <div className="output">
          <h3>{data.name}</h3>
          <p>Temperature : {data.main.temp} °C</p>
          <p>Weather : {data.weather[0].description}</p>
          <p>Humidity : {data.main.humidity}%</p>
        </div>
      )}
    </div>
  )
}

export default Weather