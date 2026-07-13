import React from 'react';
import { WeatherProvider } from './context/WeatherContext';
import WeatherApp from './components/WeatherApp';
import './App.css';

function App() {
  return (
    <WeatherProvider>
      <div className="App">
        <WeatherApp />
      </div>
    </WeatherProvider>
  );
}

export default App;