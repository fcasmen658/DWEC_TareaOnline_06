import React from 'react';

/**
 * Componente funcional que renderiza la tarjeta individual de un animal.
 * @param {Object} props.animal - Datos del animal (nombre, foto, etc)
 * @param {Function} props.onAdopt - Función Callback que se dispara al pulsar adoptar
 */
const AnimalCard = ({ animal, onAdopt }) => {
    return (
        <div className="animal-card">
            <img src={animal.image} alt={animal.name} className="animal-image" loading="lazy" />
            <div className="animal-info">
                <h3>{animal.name}</h3>
                {/* Se delega el evento OnClick inyectando el animal pulsado al componente padre Padre */}
                <button className="btn-adopt" onClick={() => onAdopt(animal)}>
                    Adoptar
                </button>
            </div>
        </div>
    );
};

export default AnimalCard;