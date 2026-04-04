// src/Weather.js
import { useState, useEffect } from 'react';

function Weather() {
  // State for weather data, loading, error, and city
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('London');
  const [searchCity, setSearchCity] = useState('London');

  // Your API key from OpenWeatherMap
  const API_KEY = 'eadda9f7ed06b13d4eea6b075c2fb4c2'; // Replace with your actual key

  // Function to fetch weather data
  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data = await response.json();
      setWeather(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      setWeather(null);
    }
  };

  // useEffect runs when searchCity changes
  useEffect(() => {
    fetchWeather();
  }, [searchCity]); // Dependency array - runs when searchCity changes

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    setSearchCity(city);
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '20px auto',
      padding: '30px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      fontFamily: 'sans-serif',
      textAlign: 'center'
    }}>
      <h2>🌤️ Weather App</h2>
      
      {/* Search Form */}
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            style={{
              flex: 1,
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Search
          </button>
        </div>
      </form>

      {/* Loading State */}
      {loading && (
        <div style={{ padding: '20px' }}>
          <p>Loading weather data...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={{
          padding: '20px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          borderRadius: '5px'
        }}>
          <p>❌ Error: {error}</p>
          <p style={{ fontSize: '14px' }}>Try another city name</p>
        </div>
      )}

      {/* Weather Display */}
      {weather && !loading && (
        <div>
          <h3>{weather.name}, {weather.sys.country}</h3>
          
          <div style={{ fontSize: '4rem', fontWeight: 'bold', margin: '20px 0' }}>
            {Math.round(weather.main.temp)}°C
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px'
          }}>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
            <p style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>
              {weather.weather[0].description}
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px'
          }}>
            <div>
              <p style={{ margin: 0, color: '#666' }}>Humidity</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '5px 0' }}>
                {weather.main.humidity}%
              </p>
            </div>
            <div>
              <p style={{ margin: 0, color: '#666' }}>Wind Speed</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '5px 0' }}>
                {weather.wind.speed} m/s
              </p>
            </div>
            <div>
              <p style={{ margin: 0, color: '#666' }}>Feels Like</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '5px 0' }}>
                {Math.round(weather.main.feels_like)}°C
              </p>
            </div>
            <div>
              <p style={{ margin: 0, color: '#666' }}>Pressure</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '5px 0' }}>
                {weather.main.pressure} hPa
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;