/**
 * CatApi.js - Servicio asíncrono para obtener gatos
 * API: https://api.thecatapi.com/v1/images/search?limit={cantidad}
 */

/**
 * Obtiene `n` imágenes aleatorias de gatos.
 * @param {number} n - Cantidad de gatos a solicitar
 * @returns {Promise<Array>} Array de objetos estandarizado para la tarjeta
 */
export const getCats = async (n) => {
    try {
        const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=${n}`);
        if (!response.ok) throw new Error("Error en la red o servidor al obtener gatos.");
        
        const data = await response.json();
        
        // La API devuelve un array de objetos con la url en la propiedad .url.
        // Mapeamos los datos al formato estándar que espera AnimalCard
        return data.map((cat, index) => ({
            id: `cat-${index}-${Date.now()}`, // Generar ID único usando timestamp
            name: `Gatito ${index + 1}`,
            image: cat.url,
            type: 'cat'
        }));
    } catch (error) {
        console.error("Fallo Cats API: ", error);
        return [];
    }
};