import React from 'react';
import AnimalCards from './components/AnimalCards';

/**
 * Componente Raíz de la Aplicación.
 * Estructura la cabecera e instancia la retícula de tarjetas de animales.
 */
function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Centro de Adopción (React AJAX)</h1>
        <p>Adoptar salva vidas. Elige a tu nuevo mejor amigo:</p>
      </header>
      
      <main>
        <AnimalCards />
      </main>
    </div>
  )
}

export default App;