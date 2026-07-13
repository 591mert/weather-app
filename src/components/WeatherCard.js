import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ day, temp_max, temp_min, weather, isToday, isEstimated }) => {
  const getWeatherIcon = (weatherCondition) => {
    const icons = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Snow': '❄️',
      'Thunderstorm': '⛈️',
      'Drizzle': '🌦️',
      'Mist': '🌫️',
      'Smoke': '🌫️',
      'Haze': '🌫️',
      'Dust': '🌫️',
      'Fog': '🌫️',
      'Sand': '🌫️',
      'Ash': '🌫️',
      'Squall': '💨',
      'Tornado': '🌪️',
    };
    return icons[weatherCondition] || '🌤️';
  };

  const getWeatherDescription = (weatherCondition) => {
    const descriptions = {
      'Clear': 'Açık',
      'Clouds': 'Bulutlu',
      'Rain': 'Yağmurlu',
      'Snow': 'Karlı',
      'Thunderstorm': 'Fırtınalı',
      'Drizzle': 'Çiseleyen',
      'Mist': 'Sisli',
      'Smoke': 'Dumanlı',
      'Haze': 'Puslu',
      'Dust': 'Tozlu',
      'Fog': 'Sisli',
      'Sand': 'Kum Fırtınası',
      'Ash': 'Kül',
      'Squall': 'Fırtına',
      'Tornado': 'Kasırga',
    };
    return descriptions[weatherCondition] || weatherCondition || 'Veri yok';
  };

  const isDataAvailable = temp_max !== '--' && temp_min !== '--';

  return (
    <div className={`weather-card ${isToday ? 'today' : ''} ${isEstimated ? 'estimated' : ''}`}>
      <div className="card-day">
        {day}
        {isEstimated && <span className="estimated-badge">📊</span>}
      </div>
      <div className="card-icon">
        {isDataAvailable ? getWeatherIcon(weather.main) : '❓'}
      </div>
      <div className="card-description">
        {isDataAvailable ? getWeatherDescription(weather.main) : 'Veri yok'}
        {isEstimated && <span className="estimated-text"> (tahmin)</span>}
      </div>
      <div className="card-temp">
        {isDataAvailable ? (
          <>
            <span className="temp-max">{temp_max}°</span>
            <span className="temp-min">{temp_min}°</span>
          </>
        ) : (
          <span className="temp-na">--° --°</span>
        )}
      </div>
      {isToday && <div className="today-badge">Bugün</div>}
      {isEstimated && !isToday && (
        <div className="estimated-badge-small">📊 Tahmin</div>
      )}
    </div>
  );
};

export default WeatherCard;