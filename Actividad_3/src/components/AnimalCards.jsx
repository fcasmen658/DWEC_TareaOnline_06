import React, { useState, useEffect } from 'react';
import AnimalCard from './AnimalCard';
import { getDogs } from '../services/DogApi';
import { getCats } from '../services/CatApi';

/**
 * Componente Contenedor AnimalCards
 * Administra el estado global de la vista: Lista de animales, Cargas y Modales.
 */
const AnimalCards = () => {
    // --- Estados (Hooks) ---
    const [animales, setAnimales] = useState([]); // Arreglo vacío inicialmente
    const [isLoading, setIsLoading] = useState(true);
    const [adoptedAnimal, setAdoptedAnimal] = useState(null); // Guarda el animal adoptado para el modal

    // --- Efecto de ComponentDidMount ---
    // Se ejecuta 1 única vez al inicializar el componente o recargar página 
    useEffect(() => {
        const fetchAnimals = async () => {
            setIsLoading(true);
            try {
                // Hacer las peticiones de 5 Gatos y 5 Perros de forma asíncrona pero paralela
                const [dogs, cats] = await Promise.all([
                    getDogs(5),
                    getCats(5)
                ]);
                
                // Concatena y mezcla de manera barajada (random) la unión de los 10 animales
                const combinedRandomizedList = [...dogs, ...cats].sort(() => Math.random() - 0.5);
                setAnimales(combinedRandomizedList);
                
            } catch (error) {
                console.error("Error global al cargar animales", error);
            } finally {
                setIsLoading(false); // Quitar visualización de spinner
            }
        };

        fetchAnimals();
    }, []); // Array de dependencias vacío para solo ejecutar ON MOUNT

    // --- Handlers de Interacción ---
    const handleAdopt = (animal) => {
        setAdoptedAnimal(animal); // Abre el modal introduciendo el objeto en el hook
    };

    const closeModal = () => {
        setAdoptedAnimal(null); // Cierra el modal limpiando el estado
    };

    // Renderizado temprano (Condicional) si sigue descargando peticiones de red
    if (isLoading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Descargando las fichas de los animalitos...</p>
            </div>
        );
    }

    // Renderizado estándar si hay animales disponibles
    return (
        <div className="animal-cards-container">
            {/* Grid mapeando el hijo AnimalCard por cada iteración del array almacenado en hook state */}
            <div className="animal-grid">
                {animales.map((animal) => (
                    <AnimalCard 
                        key={animal.id} 
                        animal={animal} 
                        onAdopt={handleAdopt} 
                    />
                ))}
            </div>

            {/* Modal de React Condicional: Renders only if 'adoptedAnimal' !== null */}
            {adoptedAnimal && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <span className="close-btn" onClick={closeModal}>&times;</span>
                        <h2>¡Felicidades!</h2>
                        <img src={adoptedAnimal.image} alt={adoptedAnimal.name} className="modal-image"/>
                        <p>Has adoptado formalmente a <strong>{adoptedAnimal.name}</strong>. ¡Cuídalo mucho!</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnimalCards;