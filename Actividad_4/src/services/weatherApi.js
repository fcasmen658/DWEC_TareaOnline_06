/**
 * Cliente API para Open-Meteo. 
 * API REST pública (Free tier) sin clave (API Key).
 */

/**
 * Obtiene la temperatura actual y el código de cielo
 * @param {number} lat - Latitud
 * @param {number} lon - Longitud
 */
export const getWeather = async (lat, lon) => {
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=Europe/Madrid`);
        if (!response.ok) throw new Error("Error en la conexión a Open-Meteo.");
        
        const data = await response.json();
        return data.current_weather; // Retorna un obj { temperature, windspeed, weathercode... }
    } catch (error) {
        console.error("Error Weather API:", error);
        return null;
    }
};

/**
 * Función Auxiliar (Helper) para traducir los "Weather Codes" de la WMO (World Meteorological Organization)
 * a texto legible en español con un emoji amigable.
 */
export const getWeatherDescription = (code) => {
    const codes = {
        0: "Cielo despejado \u2600\uFE0F",
        1: "Principalmente despejado \uD83C\uDF24\uFE0F",
        2: "Parcialmente nublado \u26C5",
        3: "Nublado \u2601\uFE0F",
        45: "Niebla \uD83C\uDF2B\uFE0F",
        48: "Niebla con escarcha \uD83C\uDF2B\uFE0F",
        51: "Llovizna ligera \uD83C\uDF27\uFE0F",
        53: "Llovizna moderada \uD83C\uDF27\uFE0F",
        61: "Lluvia leve \uD83C\uDF26\uFE0F",
        63: "Lluvia moderada \uD83C\uDF26\uFE0F",
        65: "Lluvia fuerte \uD83C\uDF27\uFE0F",
        71: "Nieve ligera \uD83C\uDF28\uFE0F",
        95: "Tormenta Electrica \u26C8\uFE0F"
    };
    return codes[code] || "Desconocido (\u2753)";
};