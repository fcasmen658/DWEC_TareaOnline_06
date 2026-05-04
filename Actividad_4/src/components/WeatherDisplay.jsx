import React, { useContext, useState, useEffect } from 'react';
import { WeatherContext } from '../context/WeatherContext';
import { getWeather, getWeatherDescription } from '../services/weatherApi';

/**
 * Componente central que muestra los datos del clima de la ciudad actual.
 * Detecta cambios en la ciudad global y lanza la petición asíncrona hacia la API.
 */
const WeatherDisplay = () => {
    const { currentCity, favoriteCityId, setFavoriteCityId } = useContext(WeatherContext);
    
    // Estados locales del componente para la UI de peticiones asíncronas
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    // Efecto lanzado cada vez que `currentCity` cambia
    useEffect(() => {
        const fetchWeatherData = async () => {
            setLoading(true);
            setError(false);
            
            // Inyección de Coordenadas
            const data = await getWeather(currentCity.lat, currentCity.lon);
            
            if (data) {
                setWeather(data);
            } else {
                setError(true);
            }
            setLoading(false);
        };

        fetchWeatherData();
    }, [currentCity]); // Dependencia: re-ejecutar solo si se elige una ciudad distinta

    // Toggle para fijar esta ciudad visitada como Favorita (estrellita)
    const toggleFavorite = () => {
        if (favoriteCityId === currentCity.id) {
            setFavoriteCityId(null); // Quitar de favoritos
        } else {
            setFavoriteCityId(currentCity.id);
        }
    };

    const isFavorite = favoriteCityId === currentCity.id;

    // Render temprano: Carga / Spinner
    if (loading) {
        return (
            <div className="weather-card loading-box">
                <div className="spinner"></div>
                <p>Consultando el cielo en {currentCity.name}...</p>
            </div>
        );
    }

    // Render temprano: Fallo API o Red cortada
    if (error) {
        return (
            <div className="weather-card error-box">
                <p>⚠️ No se ha podido obtener la previsión de {currentCity.name}.</p>
            </div>
        );
    }

    // Render satisfactorio
    return (
        <div className={`weather-card ${isFavorite ? 'favorite-active' : ''}`}>
            <div className="weather-header">
                <h2>{currentCity.name}</h2>
                <button 
                    onClick={toggleFavorite} 
                    className={`fav-btn ${isFavorite ? 'active' : ''}`}
                    title="Fijar como ciudad por defecto al iniciar"
                >
                    {isFavorite ? '⭐ Favorita' : '☆ Marcar Favorita'}
                </button>
            </div>
            
            <div className="weather-body">
                <div className="temp-main">
                    {weather.temperature} <span className="temp-unit">°C</span>
                </div>
                <div className="desc-main">
                    {getWeatherDescription(weather.weathercode)}
                </div>
                <p className="wind">💨 Viento: {weather.windspeed} km/h</p>
            </div>
        </div>
    );
};

export default WeatherDisplay;