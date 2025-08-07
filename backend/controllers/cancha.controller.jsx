const Cancha = require('../models/cancha.model.jsx');

// Crear una nueva cancha
const createCancha = async (req, res) => {
    try {
        const { nombre } = req.body;
        const cancha = await Cancha.create({ nombre });
        res.status(201).json(cancha);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener todas las canchas
const getAllCanchas = async (req, res) => {
    try {
        const canchas = await Cancha.findAll();
        res.status(200).json(canchas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener una cancha por ID
const getCanchaById = async (req, res) => {
    try {
        const { id } = req.params;
        const cancha = await Cancha.findByPk(id);
        if (!cancha) {
            return res.status(404).json({ error: 'Cancha no encontrada' });
        }
        res.status(200).json(cancha);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Actualizar una cancha
const updateCancha = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre } = req.body;
        
        const cancha = await Cancha.findByPk(id);
        if (!cancha) {
            return res.status(404).json({ error: 'Cancha no encontrada' });
        }
        
        await cancha.update({ nombre });
        res.status(200).json(cancha);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar una cancha
const deleteCancha = async (req, res) => {
    try {
        const { id } = req.params;
        const cancha = await Cancha.findByPk(id);
        
        if (!cancha) {
            return res.status(404).json({ error: 'Cancha no encontrada' });
        }
        
        await cancha.destroy();
        res.status(200).json({ message: 'Cancha eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createCancha,
    getAllCanchas,
    getCanchaById,
    updateCancha,
    deleteCancha
};
