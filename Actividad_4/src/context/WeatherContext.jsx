import React, { createContext, useState, useEffect } from 'react';
import { cities } from '../data/cities';

// 1. Creamos y exportamos el Contexto
export const WeatherContext = createContext();

/**
 * 2. Creamos el Proveedor (Provider).
 * Almacena el Estado Global: Ciudad Activa y Ciudad Favorita,
 * y se encarga de guardar y leer de `localStorage` para persistencia.
 */
export const WeatherProvider = ({ children }) => {
    
    // Inicializar favorito desde localStorage. Si no existe devuelve null.
    const [favoriteCityId, setFavoriteCityId] = useState(() => {
        return localStorage.getItem('favoriteCityId') || null;
    });

    // Inicializar la vista con la ciudad favorita si existe. Si no, por defecto Almería.
    const [currentCity, setCurrentCity] = useState(() => {
        const savedFav = localStorage.getItem('favoriteCityId');
        if (savedFav) {
            const city = cities.find(c => c.id === savedFav);
            if (city) return city;
        }
        
        // Si no hay guardada previamente o si se borran datos, busca Almería ("alm") de la lista.
        // Si por lo que fuera no la encuentra, carga la primera del array.
        const defaultCity = cities.find(c => c.id === 'alm');
        return defaultCity || cities[0];
    });

    // Al detectar cambios en favoriteCityId, guardarlo permanentemente en localStorage
    useEffect(() => {
        if (favoriteCityId) {
            localStorage.setItem('favoriteCityId', favoriteCityId);
        } else {
            localStorage.removeItem('favoriteCityId'); // Permitir "desmarcar" favorito
        }
    }, [favoriteCityId]);

    // Retorna el contexto provisto con todas las variables y funciones mutadoras
    return (
        <WeatherContext.Provider value={{ 
            currentCity, 
            setCurrentCity, 
            favoriteCityId, 
            setFavoriteCityId 
        }}>
            {children}
        </WeatherContext.Provider>
    );
};