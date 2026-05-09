import React, { useEffect, useState } from 'react'
import './sticky.css'
import axios from 'axios'

const Sticky = () => {
  const [weather, setWeather] = useState(null);
  const API_KEY = "0fec6f095ffd21f11e6764589e71dc4b";

  useEffect(() => {
    const fetchWeather = async (lat, lon) => {
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const res = await axios.get(url);
        setWeather(res.data);
      } catch (err) {
        console.error("Axios Error:", err.response ? err.response.data : err.message);
      }
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(latitude, longitude);
      },
      (err) => { console.warn("Location error:", err); }
    );
  }, []);


  return (
    <div className='sticky'>
      <div className='weather'>
        {weather ? (
          <div className="all-weather">
            <div className='details'>
              <h1 className="main-temp">{Math.round(weather.main.temp)}°</h1>
              <div className="sub-details">
                <p className="condition">{weather.weather[0].main}</p>
                <p className="feels-like">Feels {Math.round(weather.main.feels_like)}°</p>
              </div>
            </div>
            <img
              className='icon-weather'
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
          </div>
        ) : (
          <p className="loading-text">Loading...</p>
        )}
      </div>
      <div className="notes"></div>
    </div>
  );
};

export default Sticky;