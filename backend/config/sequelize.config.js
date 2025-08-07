const {Sequelize} = require('sequelize');
const username = 'root';
const password = 'root';
const database = 'CanchasDeportivas';
const host = 'localhost';

const initializeSequelize = new Sequelize(`mysql://${username}:${password}@localhost`);
initializeSequelize.query(`CREATE DATABASE IF NOT EXISTS ${database}`)
.then(() => console.log(`Database ${database} created successfully.`))
.catch((error) =>{ 

    console.error('Error creating database:', error);
    process.exit(1);
});

const sequelize = new Sequelize(database, username, password, { 
    host: host,
    dialect: 'mysql'
    });

sequelize.sync({alter: true})
.then(() => console.log('Database synchronized successfully.'))
.catch((error) => {
    console.error('Error synchronizing database:', error);
});

module.exports = sequelize;

