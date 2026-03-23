import { motion } from 'framer-motion';
import StateCard from './StateCard';

function WeatherCard({ weather }) {
    return (

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }} className='text-white text-center flex flex-col justify-center items-center
        '>
            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
                className='w-16 h-16'
            />
            <h3 className='text-xl font-bold'>{weather.name}, {weather.sys.country}</h3>
            <p className='text-5xl font-thin tracking-tight'>{Math.round(weather.main.temp)}°C</p>
            <p className='text-white/60 text-sm capitalize'>{weather.weather[0].description}</p>

            <div className='flex mt-4 gap-2 flex-wrap justify-center'>
                <StateCard label="Feels like" value={`${Math.round(weather.main.feels_like)}°C`} />
                <StateCard label="Humidity" value={`${weather.main.humidity}%`} />
                <StateCard label="Wind" value={`${Math.round(weather.wind.speed)} m/s`} />
            </div>
        </motion.div>
    );
}

export default WeatherCard;