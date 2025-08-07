const CanchaHorarioController = require('../controllers/canchaHorario.controller.jsx');

module.exports = (app) => {
  app.post('/api/cancha-horarios', CanchaHorarioController.createCanchaHorario);
  app.get('/api/cancha-horarios', CanchaHorarioController.getAllCanchaHorarios);
  app.get('/api/cancha-horarios/:id', CanchaHorarioController.getCanchaHorarioById);
  app.put('/api/cancha-horarios/:id', CanchaHorarioController.updateCanchaHorario);
  app.delete('/api/cancha-horarios/:id', CanchaHorarioController.deleteCanchaHorario);
  app.get('/api/cancha-horarios/cancha/:canchaId', CanchaHorarioController.getHorariosByCancha);
};
