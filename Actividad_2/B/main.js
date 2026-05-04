// --- Referencias al DOM ---
const pokemonGrid = document.getElementById('pokemon-grid');
const loadingIndicator = document.getElementById('loading');
const modal = document.getElementById('pokemon-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal');

// --- Variables de Estado para el Scroll Infinito ---
let offset = 0;           // A partir de qué número de Pokémon empezamos a pedir
const limit = 20;         // Cuántos Pokémon pedimos en cada bloque (aumentado para asegurar que haya scroll)
let isLoading = false;    // Flag (bandera) que evita peticiones múltiples simultáneas

/**
 * Función principal para obtener un bloque de Pokémon.
 * Utiliza fetch con async/await.
 */
async function fetchPokemons() {
    // Si ya estamos cargando datos, detenemos la ejecución para evitar peticiones duplicadas
    if (isLoading) return;

    // Actualizamos el flag a true e indicamos visualmente que está cargando
    isLoading = true;
    loadingIndicator.classList.remove('hidden');

    try {
        // Obtenemos la lista general con el paginador de PokeAPI
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
        if (!response.ok) throw new Error("Error al consultar la PokeAPI.");
        
        const data = await response.json();
        
        // Obtenemos el array con nombre y URL de los primeros 10 Pokémon
        const pokemonList = data.results;

        // Por cada Pokémon de la lista, hacemos una subpetición para obtener sus detalles completos (sprite, tipos, etc.)
        // Usamos Promise.all para hacer todas estas 10 subpeticiones de forma concurrente
        const pokemonDetailsPromises = pokemonList.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return await res.json();
        });

        // Esperamos a que todos los detalles se hayan descargado
        const detailedPokemons = await Promise.all(pokemonDetailsPromises);

        // Renderizamos cada Pokémon en la cuadrícula (grid)
        detailedPokemons.forEach(renderPokemonCard);

        // Aumentamos el offset para que la próxima vez pida los 10 siguientes
        offset += limit;
    } catch (error) {
        console.error("Error cargando los Pokémon:", error);
        alert("Hubo un error cargando los Pokémon.");
    } finally {
        // Tras acabar (haya fallado o no), reseteamos el flag de carga y ocultamos el spinner
        isLoading = false;
        loadingIndicator.classList.add('hidden');
    }
}

/**
 * Función para crear el elemento HTML de un Pokémon e insertarlo en el contenedor
 * @param {Object} pokemon - Objeto con todos los detalles del pokemon
 */
function renderPokemonCard(pokemon) {
    // Creamos la tarjeta contenedor
    const card = document.createElement('div');
    card.classList.add('pokemon-card');

    // Extraemos la URL de la imagen principal del sprite (front_default)
    const imageUrl = pokemon.sprites.front_default || '';

    // Insertamos imagen y nombre (con mayúscula inicial por CSS)
    card.innerHTML = `
        <img src="${imageUrl}" alt="Sprite de ${pokemon.name}" loading="lazy">
        <p class="pokemon-name">${pokemon.name}</p>
    `;

    // Añadimos el evento Click para abrir la ventana modal
    card.addEventListener('click', () => {
        openModal(pokemon);
    });

    // Inyectamos la tarjeta como hijo del Grid
    pokemonGrid.appendChild(card);
}

/**
 * Muestra el cuadro de diálogo flotante (Modal) con la información extendida
 * @param {Object} pokemon 
 */
function openModal(pokemon) {
    // Obtenemos una imagen de mayor resolución si está disponible, o usamos la normal
    const imageUrl = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
    
    // Obtenemos el peso (viene en hectogramos -> convertimos a kg) y altura (decímetros -> metros)
    const weightKg = (pokemon.weight / 10).toFixed(1);
    const heightM = (pokemon.height / 10).toFixed(1);

    // Mapeamos los tipos para crear etiquetas unidas
    const typesHtml = pokemon.types.map(t => `<span>${t.type.name}</span>`).join('');

    // Construimos la vista interna del modal
    modalBody.innerHTML = `
        <div class="modal-body">
            <img src="${imageUrl}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
            <p><strong>Altura:</strong> ${heightM} m</p>
            <p><strong>Peso:</strong> ${weightKg} kg</p>
            <div class="types">
                <strong>Tipo(s):</strong><br>
                ${typesHtml} 
            </div>
        </div>
    `;

    // Mostramos el modal quitando la clase "hidden"
    modal.classList.remove('hidden');
}

/**
 * Cierra la ventana emergente Modal
 */
function closeModal() {
    modal.classList.add('hidden');
}

// --- Escuchadores de Eventos Globales ---

// Cierra el modal al pulsar la típica 'X'
closeModalBtn.addEventListener('click', closeModal);

// Cierra el modal pinchando en cualquier parte oscura del exterior de la tarjeta
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Evento principal para el "Scroll Infinito". 
// Se dispara recurrentemente al mover la rueda del ratón
window.addEventListener('scroll', () => {
    // Calculamos si hemos llegado casi al final de la página
    // scrollTop + innerHeight nos dice píxeles totales renderizados desde arriba.
    // offsetHeight es el tamaño total del documento. Damos un margen de 100px.
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - 100) {
        fetchPokemons(); // Intentar cargar nuevos Pokémon (bloqueado por 'isLoading' si ya está en ello)
    }
});

// Carga Inicial: Cargar los primeros 10 al arrancar la página web
window.addEventListener('DOMContentLoaded', () => {
    fetchPokemons();
});