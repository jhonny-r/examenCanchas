const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config.js');

const Horario = sequelize.define('Horario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    horario: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Horario;
