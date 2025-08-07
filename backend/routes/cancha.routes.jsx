const CanchaController = require('../controllers/cancha.controller.jsx');

module.exports = (app) => {
  app.post('/api/canchas', CanchaController.createCancha);
  app.get('/api/canchas', CanchaController.getAllCanchas);
  app.get('/api/canchas/:id', CanchaController.getCanchaById);
  app.put('/api/canchas/:id', CanchaController.updateCancha);
  app.delete('/api/canchas/:id', CanchaController.deleteCancha);
};
