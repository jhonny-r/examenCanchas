import logo from './logo.svg';
import './App.css';
import ListaCanchas from './Componentes/ListaCanchas';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';






function App() {
  const [canchas, setCanchas] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/canchas')
      .then(response => {
        // Actualizamos el estado con los datos obtenidos
        setCanchas(response.data);
        console.log("Canchas cargadas:", response.data);
      })
      .catch(error => {
        console.error("Error al obtener las canchas:", error);
      });
  }, []);

  // Función para reservar una cancha
  const reservarCancha = async (canchaId, horarioId) => {
    try {
      const response = await axios.post('http://localhost:8000/api/cancha-horarios', {
        canchaId: canchaId,
        horarioId: horarioId
      });
      
      console.log("Reserva creada:", response.data);
      alert("¡Cancha reservada exitosamente!");
      return true;
    } catch (error) {
      console.error("Error al reservar la cancha:", error);
      
      if (error.response && error.response.data && error.response.data.error) {
        // Si el error viene del servidor (cancha ocupada)
        alert(`Error: ${error.response.data.error}`);
      } else {
        alert("Error al reservar la cancha. Intenta nuevamente.");
      }
      return false;
    }
  };

  // Función para obtener horarios ocupados de una cancha
  const obtenerHorariosOcupados = async (canchaId) => {
    try {
      const response = await axios.get(`http://localhost:8000/api/cancha-horarios/cancha/${canchaId}`);
      return response.data.map(item => item.horarioId);
    } catch (error) {
      console.error("Error al obtener horarios ocupados:", error);
      return [];
    }
  };

  return (
    <div className="App">
      <BrowserRouter>
        <AppContent canchas={canchas} reservarCancha={reservarCancha} obtenerHorariosOcupados={obtenerHorariosOcupados} />
      </BrowserRouter>
    </div>
  );
}

function AppContent({ canchas, reservarCancha, obtenerHorariosOcupados }) {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={
        <div>
          <h1>Bienvenido al sistema de canchas</h1>
          <button className="boton" onClick={() => navigate('/ListaCanchas')}>Ver canchas</button>
        </div>
      } />
      <Route path="/ListaCanchas" element={<ListaCanchas canchas={canchas} reservarCancha={reservarCancha} obtenerHorariosOcupados={obtenerHorariosOcupados} />} />
    </Routes>
  );
}

export default App;
