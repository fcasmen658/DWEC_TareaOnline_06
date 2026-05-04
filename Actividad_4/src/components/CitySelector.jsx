import React, { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext';
import { cities } from '../data/cities';

/**
 * Componente que muestra un Dropdown (Menú Select) para elegir la población a consultar.
 */
const CitySelector = () => {
    const { currentCity, setCurrentCity } = useContext(WeatherContext);

    // Handler al cambiar el select
    const handleSelectChange = (e) => {
        const selectedId = e.target.value;
        const cityObj = cities.find(c => c.id === selectedId);
        if (cityObj) {
            setCurrentCity(cityObj); // Subimos la ciudad seleccionada al Context global
        }
    };

    return (
        <div className="selector-container">
            <label htmlFor="city-select"><strong>Selecciona una población: </strong></label>
            <select 
                id="city-select" 
                value={currentCity.id} 
                onChange={handleSelectChange}
                className="select-css"
            >
                {cities.map((city) => (
                    <option key={city.id} value={city.id}>
                        {city.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CitySelector;