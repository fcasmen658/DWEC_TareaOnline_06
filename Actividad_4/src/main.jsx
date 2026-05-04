import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { WeatherProvider } from './context/WeatherContext.jsx'

/**
 * Punto de entrada de React. 
 * Envolvemos toda la aplicación HTTP y de UI con <WeatherProvider> 
 * para disponer del Context y del state de favoritos globalmente.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WeatherProvider>
      <App />
    </WeatherProvider>
  </React.StrictMode>,
)