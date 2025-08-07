// Importamos React, useState y useEffect
import React, { useState, useEffect } from "react";
// Importamos useNavigate para la navegación programática entre rutas
import { useNavigate } from "react-router-dom";
// Importamos axios para las peticiones HTTP
import axios from 'axios';

function ListaCanchas({ canchas, reservarCancha, obtenerHorariosOcupados }) {
  // Estado para almacenar los horarios
  const [horarios, setHorarios] = useState([]);
  // Estado para almacenar los horarios seleccionados por cada cancha
  const [horariosSeleccionados, setHorariosSeleccionados] = useState({});
  // Estado para almacenar los horarios ocupados por cancha
  const [horariosOcupados, setHorariosOcupados] = useState({});
  // Estado para almacenar mensajes por cancha
  const [mensajes, setMensajes] = useState({});
  
  // Usamos useNavigate para redirigir a la página de creación de canchas
  const navigate = useNavigate();

  // useEffect para cargar los horarios desde la API
  useEffect(() => {
    axios.get('http://localhost:8000/api/horarios')
      .then(response => {
        // Actualizamos el estado con los datos obtenidos
        setHorarios(response.data);
        console.log("Horarios cargados:", response.data);
      })
      .catch(error => {
        console.error("Error al obtener los horarios:", error);
      });
  }, []);

  // useEffect para cargar los horarios ocupados cuando cambien las canchas
  useEffect(() => {
    const cargarHorariosOcupados = async () => {
      if (canchas && canchas.length > 0) {
        const horariosOcupadosTemp = {};
        
        for (const cancha of canchas) {
          const ocupados = await obtenerHorariosOcupados(cancha.id);
          horariosOcupadosTemp[cancha.id] = ocupados;
        }
        
        setHorariosOcupados(horariosOcupadosTemp);
        console.log("Horarios ocupados por cancha:", horariosOcupadosTemp);
      }
    };

    cargarHorariosOcupados();
  }, [canchas, obtenerHorariosOcupados]);

  // Función para manejar el cambio de horario seleccionado
  const handleHorarioChange = (canchaId, horarioId) => {
    setHorariosSeleccionados(prev => ({
      ...prev,
      [canchaId]: horarioId
    }));
  };

  // Función para obtener horarios disponibles para una cancha específica
  const getHorariosDisponibles = (canchaId) => {
    const ocupados = horariosOcupados[canchaId] || [];
    return horarios.filter(horario => !ocupados.includes(horario.id));
  };

  // Función para manejar la reserva
  const handleReservar = async (cancha) => {
    const horarioSeleccionado = horariosSeleccionados[cancha.id];
    
    // Limpiar mensaje anterior
    setMensajes(prev => ({
      ...prev,
      [cancha.id]: ""
    }));
    
    if (!horarioSeleccionado) {
      setMensajes(prev => ({
        ...prev,
        [cancha.id]: { tipo: "error", texto: "Por favor selecciona un horario antes de reservar" }
      }));
      return;
    }

    try {
      const response = await axios.post('http://localhost:8000/api/cancha-horarios', {
        canchaId: cancha.id,
        horarioId: parseInt(horarioSeleccionado)
      });

      // Mensaje de éxito
      setMensajes(prev => ({
        ...prev,
        [cancha.id]: { tipo: "exito", texto: "¡Cancha reservada exitosamente!" }
      }));

      // Limpiar la selección después de una reserva exitosa
      setHorariosSeleccionados(prev => ({
        ...prev,
        [cancha.id]: ""
      }));

      // Recargar los horarios ocupados para esta cancha
      const nuevosOcupados = await obtenerHorariosOcupados(cancha.id);
      setHorariosOcupados(prev => ({
        ...prev,
        [cancha.id]: nuevosOcupados
      }));

      // Limpiar mensaje después de 3 segundos
      setTimeout(() => {
        setMensajes(prev => ({
          ...prev,
          [cancha.id]: ""
        }));
      }, 3000);

    } catch (error) {
      console.error("Error al reservar la cancha:", error);
      
      let mensajeError = "Error al reservar la cancha. Intenta nuevamente.";
      
      if (error.response && error.response.data && error.response.data.error) {
        mensajeError = error.response.data.error;
      }

      setMensajes(prev => ({
        ...prev,
        [cancha.id]: { tipo: "error", texto: mensajeError }
      }));

      // Limpiar mensaje de error después de 5 segundos
      setTimeout(() => {
        setMensajes(prev => ({
          ...prev,
          [cancha.id]: ""
        }));
      }, 5000);
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Lista de Canchas</h1>
      {/* Botón para navegar a la página de creación de canchas */}
      <button onClick={() => navigate("/")}>Salir</button>

      {/* Lista de canchas */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center' 
      }}>
        {canchas && canchas.length > 0 ? (
          canchas.map((cancha) => (
            <div key={cancha.id} style={{ 
              border: '1px solid #ddd', 
              margin: '10px', 
              padding: '15px', 
              fontSize: '14px',
              borderRadius: '15px',
              backgroundColor: '#f9f9f9',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              maxWidth: '300px'
            }}>
              <p><strong>Nombre:</strong> {cancha.nombre}</p>
              
              <p><strong>Horarios disponibles:</strong></p>
              <select 
                value={horariosSeleccionados[cancha.id] || ""}
                onChange={(e) => handleHorarioChange(cancha.id, e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  marginBottom: '10px',
                  borderRadius: '5px',
                  border: '1px solid #ccc'
                }}>
                <option value="">Selecciona un horario</option>
                {(() => {
                  const horariosDisponibles = getHorariosDisponibles(cancha.id);
                  return horariosDisponibles.length > 0 ? (
                    horariosDisponibles.map((horario) => (
                      <option key={horario.id} value={horario.id}>
                        {horario.horario}
                      </option>
                    ))
                  ) : (
                    <option value="" disabled>No hay horarios disponibles</option>
                  );
                })()}
              </select>
              
              {/* Área de mensajes */}
              {mensajes[cancha.id] && (
                <div style={{
                  padding: '8px',
                  marginBottom: '10px',
                  borderRadius: '5px',
                  fontSize: '12px',
                  backgroundColor: mensajes[cancha.id].tipo === 'exito' ? '#d4edda' : '#f8d7da',
                  color: mensajes[cancha.id].tipo === 'exito' ? '#155724' : '#721c24',
                  border: `1px solid ${mensajes[cancha.id].tipo === 'exito' ? '#c3e6cb' : '#f5c6cb'}`
                }}>
                  {mensajes[cancha.id].texto}
                </div>
              )}
              
              <button style={{
                backgroundColor: 'green',
                color: 'white',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                width: '100%',
                fontSize: '14px'
              }}
              onClick={() => handleReservar(cancha)}>
                Reservar
              </button>
            </div>
          ))
        ) : (
          <p>No hay canchas disponibles</p>
        )}
      </div>
    </div>
  );
}

export default ListaCanchas;
