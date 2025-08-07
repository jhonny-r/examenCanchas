const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config.js');

const Cancha = sequelize.define('Cancha', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    }
});
module.exports = Cancha;
