import React, { useContext, useEffect } from 'react';
import { WeatherContext } from '../context/WeatherContext';
import WeatherCard from './WeatherCard';
import './WeatherApp.css';

const WeatherApp = () => {
  const { 
    selectedCity, 
    setSelectedCity, 
    weatherData, 
    loading, 
    error, 
    cities,
    getUserLocation 
  } = useContext(WeatherContext);

  useEffect(() => {
    getUserLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Hava durumu verileri yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          Tekrar Dene
        </button>
      </div>
    );
  }

  return (
    <div className="weather-app">
      <div className="header">
        <div className="header-content">
          <h1 className="city-name">{selectedCity}</h1>
          <div className="date-display">
            {new Date().toLocaleDateString('tr-TR', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric' 
            })}
          </div>
        </div>
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="city-select"
        >
          {cities.map(city => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="weather-cards-container">
        <div className="weather-cards">
          {weatherData.map((data, index) => (
            <WeatherCard key={index} {...data} />
          ))}
        </div>
      </div>

      <div className="footer">
        <p>📊 7 Günlük Hava Durumu Tahmini</p>
        <p className="footer-sub">
          Veriler OpenWeatherMap API tarafından sağlanmaktadır
        </p>
        <p className="footer-credit">
          🌤️ Hava Durumu Uygulaması - {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default WeatherApp;