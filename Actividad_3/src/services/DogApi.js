/**
 * DogApi.js - Servicio asíncrono para obtener perros
 * API: https://dog.ceo/api/breeds/image/random/{cantidad}
 */

/**
 * Obtiene `n` imágenes aleatorias de perros.
 * @param {number} n - Cantidad de perros a solicitar
 * @returns {Promise<Array>} Array de objetos estandarizado para la tarjeta
 */
export const getDogs = async (n) => {
    try {
        const response = await fetch(`https://dog.ceo/api/breeds/image/random/${n}`);
        if (!response.ok) throw new Error("Error en la red o servidor al obtener perros.");
        
        const data = await response.json();
        
        // La API devuelve un array directo de URLs de strings en la propiedad 'message'
        // Mapeamos los datos al formato estándar que espera AnimalCard
        return data.message.map((url, index) => ({
            id: `dog-${index}-${Date.now()}`, // Generar ID único usando timestamp
            name: `Perrito ${index + 1}`,
            image: url,
            type: 'dog'
        }));
    } catch (error) {
        console.error("Fallo Dogs API: ", error);
        return [];
    }
};