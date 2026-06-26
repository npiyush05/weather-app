import { useState } from 'react'
import './App.css'
import { getWeather } from './components/services/weatherServices';
import Search from './components/Search';
import WeatherCard from './components/WeatherCard';

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    try {
          const data = await getWeather(city);

          if (data.cod !== 200) {
            setError(data.message || "City not found");
            setWeather(null);
            return;
    }
        setWeather(data);
        setError("");
  } catch (error) {
    setError("something went wrong");
  }
  };

  return (
    <div className="container">
     
      <Search onSearch={handleSearch} />
{error && <p>{error}</p>}
{weather && <WeatherCard data={weather} />}
    
    </div>
  );
}

export default App;
