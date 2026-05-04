/**
 * Referencias a elementos del DOM de la tarjeta del perro.
 * Seleccionamos la imagen, el spinner de carga, el mensaje de error y el botón de recarga.
 */
const dogImage = document.getElementById('dog-image');
const dogSpinner = document.getElementById('dog-spinner');
const dogError = document.getElementById('dog-error');
const btnDog = document.getElementById('btn-dog');

/**
 * Referencias a elementos del DOM de la tarjeta del gato.
 * Seleccionamos la imagen, el spinner de carga, el mensaje de error y el botón de recarga.
 */
const catImage = document.getElementById('cat-image');
const catSpinner = document.getElementById('cat-spinner');
const catError = document.getElementById('cat-error');
const btnCat = document.getElementById('btn-cat');

/**
 * Función para obtener y mostrar la imagen del Perro de forma asíncrona.
 * Utiliza la API nativa del navegador: `fetch` consumida a través de Promesas (.then / .catch).
 */
function loadDog() {
    // 1. Mostrar estado de carga (ocultar imagen/errores y mostrar spinner)
    dogImage.classList.add('hidden');
    dogError.classList.add('hidden');
    dogSpinner.classList.remove('hidden');

    // 2. Realizar petición GET asíncrona a la API de perros
    fetch("https://dog.ceo/api/breeds/image/random")
        .then(response => {
            // Verificar si la respuesta de la red fue exitosa (código HTTP 200-299)
            if (!response.ok) throw new Error("Error en la subida de los datos o respuesta no exitosa desde el servidor.");
            // Parsear el cuerpo de la respuesta a JSON
            return response.json();
        })
        .then(data => {
            // Actualizar el DOM: Se establece la ruta de la nueva imagen
            dogImage.src = data.message;
            // Se utiliza el evento 'onload' para garantizar que el spinner solo desaparezca cuando la imagen ya esté descargada y lista para mostrarse
            dogImage.onload = () => {
                dogSpinner.classList.add('hidden'); // Ocultar spinner
                dogImage.classList.remove('hidden'); // Mostrar imagen
            };
        })
        .catch(error => {
            // Manejar errores de red o excepciones lanzadas en el try 
            console.error("Error al cargar el perro:", error);
            dogSpinner.classList.add('hidden');     // Ocultar spinner
            dogError.classList.remove('hidden');    // Mostrar el mensaje de error para dar feedback al usuario
        });
}

/**
 * Función para obtener y mostrar la imagen del Gato de forma asíncrona.
 * Utiliza una librería de terceros: `axios` combinada con la sintaxis moderna `async/await` y bloque `try/catch`.
 */
async function loadCat() {
    // 1. Mostrar estado de carga (ocultar imagen/errores y mostrar spinner)
    catImage.classList.add('hidden');
    catError.classList.add('hidden');
    catSpinner.classList.remove('hidden');

    // 2. Realizar petición asíncrona a la API de gatos
    try {
        // Pausar la ejecución de esta función asíncrona hasta recibir respuesta de la petición HTTP GET
        const response = await axios.get("https://api.thecatapi.com/v1/images/search");

        // Axios parsea automáticamente el JSON, por tanto el objeto en `response.data` ya es manejable
        // Modificar ruta de la imagen en el DOM con el primer elemento enviado desde la API
        catImage.src = response.data[0].url;
        
        // Esperar a que la imagen se descargue completamente para intercambiar spinner por imagen mostrada
        catImage.onload = () => {
            catSpinner.classList.add('hidden');  // Ocultar spinner
            catImage.classList.remove('hidden'); // Mostrar imagen
        };
    } catch (error) {
        // Controlar el error de red utilizando el bloque catch. Mostrando mensaje al usuario final.
        console.error("Error al cargar el gato:", error);
        catSpinner.classList.add('hidden');      // Ocultar spinner
        catError.classList.remove('hidden');     // Mostrar el panel de error
    }
}

// --- Event Listeners ---
// Añadimos detectores de clic sobre los botones llamando a sus funciones de rescate de imágenes de datos asíncronos.
btnDog.addEventListener('click', loadDog);
btnCat.addEventListener('click', loadCat);

// Escuchamos el evento de carga completa del árbol DOM para lanzar una primera petición a ambas APIs nada más acceder a la página web
window.addEventListener('DOMContentLoaded', () => {
    loadDog(); // Obtener primer perro
    loadCat(); // Obtener primer gato
});