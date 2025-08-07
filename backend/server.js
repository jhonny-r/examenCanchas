const express = require('express');
const cors = require('cors');
const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

require('./config/sequelize.config.js');

const getAllCanchas = require('./routes/cancha.routes.jsx');
getAllCanchas(app);

const getAllHorarios = require('./routes/horario.routes.jsx');
getAllHorarios(app);

const getAllCanchaHorarios = require('./routes/canchaHorario.routes.jsx');
getAllCanchaHorarios(app);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
