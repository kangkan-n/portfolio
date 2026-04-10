import React, { useState } from 'react'

const Weather = () => {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = import.meta.env.VITE_API_KEY;
  const getWeather = async () => {
    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      const result = await res.json();
      setWeather(result);
    } catch (err) {
      setError(err.message + '. Please check the city name or API key.');
      console.log(error)
    }
  };
  return (
     <div className="weather">
      <h1>Weather</h1>
      <input type="text" placeholder="Enter your city"  onChange={(e) => setCity(e.target.value)} />
      <button onClick={getWeather}>Search</button>
      {weather && (
        <div className="output">
           <h3>{weather.name}</h3>
           <p>Temperature : {weather.main.temp} °C</p>
           <p>Weather : {weather.weather[0].description}</p>
           <p>Humidity : {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  )
}

export default Weather