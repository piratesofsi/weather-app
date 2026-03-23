import { useEffect, useState } from 'react';
import './App.css';
import toast, { Toaster } from 'react-hot-toast';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import { motion } from 'framer-motion';

const API_KEY = "bb458bdc19562d6c02366dbb8e75c413";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [search, setSearch] = useState(true);
  const [history, setHistory] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(saved);
  }, []);

  function handleChange(e) {
    const value = e.target.value;
    setCity(value);
    setFiltered(value.trim() === "" ? history : history.filter(i => i.toLowerCase().includes(value.toLowerCase())));
    setShowDropdown(true);
  }

  async function getWeather(selectedCity) {
    const cityName = (selectedCity || city).trim();
    if (!cityName) return;

    setSearch(false);
    setWeather(null);

    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`);
      const data = await res.json();

      if (data.cod !== 200) { toast.error("City not found"); setSearch(true); return; }

      setWeather(data);
      setCity("");

      let updatedHistory = JSON.parse(localStorage.getItem("history")) || [];
      updatedHistory = [cityName, ...updatedHistory.filter(i => i !== cityName)].slice(0, 5);
      localStorage.setItem("history", JSON.stringify(updatedHistory));
      setHistory(updatedHistory);

    } catch {
      toast.error("Network error");
    } finally {
      setSearch(true);
    }
  }
  

  return (
    <section className='min-h-screen  bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 flex justify-center items-center p-4 transition-all duration-500'>
      <Toaster />
      <motion.div layout transition={{ duration: 0.4, ease: "easeInOut" }}  className='flex flex-col gap-5 w-[90%] max-w-sm  backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl rounded-2xl p-6'>
        <h2 className='text-center text-2xl font-bold text-white'>Weather App</h2>

        <SearchBar
          city={city}
          onChange={handleChange}
          onFocus={() => { setFiltered(history); setShowDropdown(true); }}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.target.blur(); getWeather(city); } }}
          onSearch={() => getWeather(city)}
          onSelect={(item) => { setCity(item); setShowDropdown(false) }}
          search={search}
          filtered={filtered}
          showDropdown={showDropdown}
        />

        {weather && <WeatherCard weather={weather} />}
      </motion.div>
    </section>
  );
}

export default App;