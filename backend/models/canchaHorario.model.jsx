const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config.js');
const Cancha = require('./cancha.model.jsx');
const Horario = require('./horario.model.jsx');

const CanchaHorario = sequelize.define('CanchaHorario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    canchaId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Cancha,
            key: 'id'
        }
    },
    horarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Horario,
            key: 'id'
        }
    }
});

// Definir las asociaciones
CanchaHorario.belongsTo(Cancha, { foreignKey: 'canchaId', as: 'cancha' });
CanchaHorario.belongsTo(Horario, { foreignKey: 'horarioId', as: 'horario' });

module.exports = CanchaHorario;
