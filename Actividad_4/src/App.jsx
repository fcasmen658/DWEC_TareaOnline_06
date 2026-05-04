import React from 'react';
import CitySelector from './components/CitySelector';
import WeatherDisplay from './components/WeatherDisplay';

function App() {
  return (
    <div className="container">
      <header>
        <h1>🌤️ El Tiempo - España</h1>
        <p>Consulta las condiciones meteorológicas en las principales ciudades.</p>
      </header>

      <main>
        <section className="controls">
          <CitySelector />
        </section>

        <section className="display">
          <WeatherDisplay />
        </section>
      </main>
      
      <footer>
        <p>Los datos son extraídos mediante la API pública de libre acceso de <strong>Open-Meteo</strong>.</p>
      </footer>
    </div>
  )
}

export default App;