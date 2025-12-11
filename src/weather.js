import React, { useState } from "react";
import "./weather.css";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = '5f6cbc5e36066df2c09e1040b1767eeb';

  const getWeather = async () => {
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  // Convert timestamp to local time
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="weather-container">
      <h1 className="weather-title">🌾 Agriculture Weather Info</h1>
      <div className="weather-search">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="weather-input"
        />
        <button onClick={getWeather} className="weather-button">
          Get Weather
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>🌡 Temperature: {weather.main.temp} °C (Feels like: {weather.main.feels_like} °C)</p>
          <p>🌥 Condition: {weather.weather[0].description}</p>
          <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Pressure: {weather.main.pressure} hPa</p>
          <p>🌄 Sunrise: {formatTime(weather.sys.sunrise)}</p>
          <p>🌇 Sunset: {formatTime(weather.sys.sunset)}</p>
          <p>👁 Visibility: {weather.visibility / 1000} km</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
