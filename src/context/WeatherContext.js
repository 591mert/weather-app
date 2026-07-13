import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const WeatherContext = createContext();

// API anahtarını environment variable'dan al
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

// Eğer API anahtarı yoksa uyarı göster
if (!API_KEY) {
  console.warn('⚠️ REACT_APP_WEATHER_API_KEY bulunamadı! .env dosyasını kontrol edin.');
}

// Türkiye'nin 81 ili ve koordinatları
export const CITIES = {
  'Adana': { lat: 37.0000, lon: 35.3213 },
  'Adıyaman': { lat: 37.7648, lon: 38.2786 },
  'Afyonkarahisar': { lat: 38.7507, lon: 30.5567 },
  'Ağrı': { lat: 39.7191, lon: 43.0503 },
  'Aksaray': { lat: 38.3687, lon: 34.0370 },
  'Amasya': { lat: 40.6539, lon: 35.8303 },
  'Ankara': { lat: 39.9334, lon: 32.8597 },
  'Antalya': { lat: 36.8841, lon: 30.7056 },
  'Ardahan': { lat: 41.1105, lon: 42.7022 },
  'Artvin': { lat: 41.1838, lon: 41.8187 },
  'Aydın': { lat: 37.8393, lon: 27.8456 },
  'Balıkesir': { lat: 39.6484, lon: 27.8826 },
  'Bartın': { lat: 41.6350, lon: 32.3334 },
  'Batman': { lat: 37.8894, lon: 41.1292 },
  'Bayburt': { lat: 40.2552, lon: 40.2249 },
  'Bilecik': { lat: 40.1431, lon: 29.9790 },
  'Bingöl': { lat: 38.8855, lon: 40.4964 },
  'Bitlis': { lat: 38.3962, lon: 42.1134 },
  'Bolu': { lat: 40.7345, lon: 31.6078 },
  'Burdur': { lat: 37.7205, lon: 30.2906 },
  'Bursa': { lat: 40.1885, lon: 29.0610 },
  'Çanakkale': { lat: 40.1553, lon: 26.4147 },
  'Çankırı': { lat: 40.5985, lon: 33.6162 },
  'Çorum': { lat: 40.5520, lon: 34.9586 },
  'Denizli': { lat: 37.7765, lon: 29.0864 },
  'Diyarbakır': { lat: 37.9144, lon: 40.2306 },
  'Düzce': { lat: 40.8434, lon: 31.1588 },
  'Edirne': { lat: 41.6772, lon: 26.5557 },
  'Elazığ': { lat: 38.6823, lon: 39.2263 },
  'Erzincan': { lat: 39.7461, lon: 39.4915 },
  'Erzurum': { lat: 39.9078, lon: 41.2652 },
  'Eskişehir': { lat: 39.7767, lon: 30.5206 },
  'Gaziantep': { lat: 37.0662, lon: 37.3833 },
  'Giresun': { lat: 40.9128, lon: 38.3896 },
  'Gümüşhane': { lat: 40.4386, lon: 39.5088 },
  'Hakkari': { lat: 37.5833, lon: 43.7333 },
  'Hatay': { lat: 36.4018, lon: 36.3498 },
  'Iğdır': { lat: 39.9208, lon: 44.0451 },
  'Isparta': { lat: 37.7648, lon: 30.5566 },
  'İstanbul': { lat: 41.0082, lon: 28.9784 },
  'İzmir': { lat: 38.4192, lon: 27.1287 },
  'Kahramanmaraş': { lat: 37.5753, lon: 36.9228 },
  'Karabük': { lat: 41.1981, lon: 32.6263 },
  'Karaman': { lat: 37.1759, lon: 33.2150 },
  'Kars': { lat: 40.6016, lon: 43.0970 },
  'Kastamonu': { lat: 41.3728, lon: 33.7758 },
  'Kayseri': { lat: 38.7223, lon: 35.4827 },
  'Kırıkkale': { lat: 39.8419, lon: 33.5063 },
  'Kırklareli': { lat: 41.7350, lon: 27.2125 },
  'Kırşehir': { lat: 39.1468, lon: 34.1591 },
  'Kilis': { lat: 36.7184, lon: 37.1152 },
  'Kocaeli': { lat: 40.8533, lon: 29.8815 },
  'Konya': { lat: 37.8714, lon: 32.4846 },
  'Kütahya': { lat: 39.4167, lon: 29.9833 },
  'Malatya': { lat: 38.3550, lon: 38.3095 },
  'Manisa': { lat: 38.6190, lon: 27.4289 },
  'Mardin': { lat: 37.3136, lon: 40.7437 },
  'Mersin': { lat: 36.8121, lon: 34.6415 },
  'Muğla': { lat: 37.2153, lon: 28.3636 },
  'Muş': { lat: 38.7383, lon: 41.4910 },
  'Nevşehir': { lat: 38.6930, lon: 34.6856 },
  'Niğde': { lat: 37.9733, lon: 34.6791 },
  'Ordu': { lat: 40.9833, lon: 37.8833 },
  'Osmaniye': { lat: 37.0750, lon: 36.2478 },
  'Rize': { lat: 41.0200, lon: 40.5196 },
  'Sakarya': { lat: 40.7733, lon: 30.5533 },
  'Samsun': { lat: 41.2928, lon: 36.3313 },
  'Siirt': { lat: 37.9333, lon: 41.9500 },
  'Sinop': { lat: 42.0260, lon: 35.1470 },
  'Sivas': { lat: 39.7483, lon: 37.0164 },
  'Şanlıurfa': { lat: 37.1591, lon: 38.7969 },
  'Şırnak': { lat: 37.5184, lon: 42.4541 },
  'Tekirdağ': { lat: 40.9780, lon: 27.5115 },
  'Tokat': { lat: 40.3167, lon: 36.5500 },
  'Trabzon': { lat: 41.0027, lon: 39.7161 },
  'Tunceli': { lat: 39.1075, lon: 39.5403 },
  'Uşak': { lat: 38.6739, lon: 29.4058 },
  'Van': { lat: 38.5083, lon: 43.3735 },
  'Yalova': { lat: 40.6550, lon: 29.2769 },
  'Yozgat': { lat: 39.8181, lon: 34.8147 },
  'Zonguldak': { lat: 41.4564, lon: 31.7987 }
};

// Türkçe alfabetik sıralama fonksiyonu
const turkishSort = (a, b) => {
  // Türkçe karakter haritası
  const turkishChars = {
    'ç': 'c', 'Ç': 'C',
    'ğ': 'g', 'Ğ': 'G',
    'ı': 'i', 'I': 'I',
    'İ': 'i', 
    'ö': 'o', 'Ö': 'O',
    'ş': 's', 'Ş': 'S',
    'ü': 'u', 'Ü': 'U'
  };

  // String'i Türkçe karakterleri dönüştürerek karşılaştırılabilir hale getir
  const convertToComparable = (str) => {
    return str.split('').map(char => turkishChars[char] || char).join('');
  };

  const aComparable = convertToComparable(a);
  const bComparable = convertToComparable(b);

  return aComparable.localeCompare(bComparable, 'tr', { sensitivity: 'base' });
};

// Hava durumu tahmini için yardımcı fonksiyon
const estimateWeatherForDay = (lastDayData, dayOffset) => {
  const tempDecrease = dayOffset * 0.5;
  
  const weatherOptions = [
    { main: 'Clear', description: 'Açık' },
    { main: 'Clouds', description: 'Bulutlu' },
    { main: 'Rain', description: 'Yağmurlu' },
    { main: 'Clear', description: 'Açık' },
    { main: 'Clouds', description: 'Parçalı Bulutlu' },
  ];
  
  let estimatedWeather = { ...lastDayData.weather };
  
  const randomIndex = Math.floor(Math.random() * 3) - 1;
  const weatherIndex = Math.min(Math.max(
    weatherOptions.findIndex(w => w.main === lastDayData.weather.main) + randomIndex,
    0
  ), weatherOptions.length - 1);
  
  if (weatherIndex >= 0 && weatherIndex < weatherOptions.length) {
    estimatedWeather = {
      main: weatherOptions[weatherIndex].main,
      description: weatherOptions[weatherIndex].description,
      icon: weatherOptions[weatherIndex].main.toLowerCase()
    };
  }

  return {
    temp_min: Math.round(lastDayData.temp_min - tempDecrease),
    temp_max: Math.round(lastDayData.temp_max - tempDecrease),
    weather: estimatedWeather,
  };
};

export const WeatherProvider = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState('İstanbul');
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Türkçe alfabetik sıralı şehir listesi
  const sortedCities = Object.keys(CITIES).sort(turkishSort);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const coords = CITIES[city];
      if (!coords) throw new Error('Şehir bulunamadı');

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast`,
        {
          params: {
            lat: coords.lat,
            lon: coords.lon,
            appid: API_KEY,
            units: 'metric',
            lang: 'tr',
            cnt: 40
          }
        }
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const sevenDays = [];
      for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() + i);
        sevenDays.push(date.toDateString());
      }

      const dailyForecasts = {};
      
      response.data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toDateString();
        
        if (sevenDays.slice(0, 5).includes(dateKey)) {
          if (!dailyForecasts[dateKey]) {
            dailyForecasts[dateKey] = {
              date: date,
              temp_min: item.main.temp_min,
              temp_max: item.main.temp_max,
              weather: item.weather[0],
              count: 1
            };
          } else {
            dailyForecasts[dateKey].temp_min = Math.min(
              dailyForecasts[dateKey].temp_min,
              item.main.temp_min
            );
            dailyForecasts[dateKey].temp_max = Math.max(
              dailyForecasts[dateKey].temp_max,
              item.main.temp_max
            );
            dailyForecasts[dateKey].count += 1;
          }
        }
      });

      const availableDays = Object.keys(dailyForecasts).length;

      if (availableDays < 7) {
        const lastDayKey = Object.keys(dailyForecasts).sort()[Object.keys(dailyForecasts).length - 1];
        const lastDayData = dailyForecasts[lastDayKey];
        
        for (let i = availableDays; i < 7; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() + i);
          const dateKey = date.toDateString();
          
          if (!dailyForecasts[dateKey]) {
            const dayOffset = i - availableDays + 1;
            const estimated = estimateWeatherForDay(lastDayData, dayOffset);
            
            dailyForecasts[dateKey] = {
              date: date,
              temp_min: estimated.temp_min,
              temp_max: estimated.temp_max,
              weather: estimated.weather,
              count: 1,
              isEstimated: true
            };
          }
        }
      }

      const formattedData = sevenDays.map(dateKey => {
        const data = dailyForecasts[dateKey];
        if (!data) {
          const date = new Date(dateKey);
          return {
            date: date,
            day: date.toLocaleDateString('tr-TR', { weekday: 'short' }),
            temp_min: '--',
            temp_max: '--',
            weather: { main: 'Unknown', description: 'Veri yok' },
            isToday: date.toDateString() === today.toDateString(),
            isEstimated: false
          };
        }
        
        return {
          date: data.date,
          day: data.date.toLocaleDateString('tr-TR', { weekday: 'short' }),
          temp_min: Math.round(data.temp_min),
          temp_max: Math.round(data.temp_max),
          weather: data.weather,
          isToday: data.date.toDateString() === today.toDateString(),
          isEstimated: data.isEstimated || false
        };
      });

      setWeatherData(formattedData);
    } catch (err) {
      setError('Hava durumu verileri alınamadı. Lütfen tekrar deneyin.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCity]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await axios.get(
              `https://api.openweathermap.org/data/2.5/weather`,
              {
                params: {
                  lat: position.coords.latitude,
                  lon: position.coords.longitude,
                  appid: API_KEY,
                  units: 'metric',
                  lang: 'tr'
                }
              }
            );
            
            const cityName = response.data.name;
            if (CITIES[cityName]) {
              setSelectedCity(cityName);
            }
          } catch (err) {
            console.error('Konum alınamadı:', err);
          }
        },
        (error) => {
          console.log('Konum izni reddedildi:', error);
        }
      );
    }
  };

  return (
    <WeatherContext.Provider value={{
      selectedCity,
      setSelectedCity,
      weatherData,
      loading,
      error,
      fetchWeather,
      getUserLocation,
      cities: sortedCities, // Türkçe alfabetik sıralı liste
    }}>
      {children}
    </WeatherContext.Provider>
  );
};