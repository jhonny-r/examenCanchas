const HorarioController = require('../controllers/horario.controller.jsx');

module.exports = (app) => {
  app.post('/api/horarios', HorarioController.createHorario);
  app.get('/api/horarios', HorarioController.getAllHorarios);
  app.get('/api/horarios/:id', HorarioController.getHorarioById);
  app.put('/api/horarios/:id', HorarioController.updateHorario);
  app.delete('/api/horarios/:id', HorarioController.deleteHorario);
};

