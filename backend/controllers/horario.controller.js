const Horario = require('../models/horario.model.jsx');

// Crear un nuevo horario
const createHorario = async (req, res) => {
    try {
        const { horario } = req.body;
        const nuevoHorario = await Horario.create({ horario });
        res.status(201).json(nuevoHorario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener todos los horarios
const getAllHorarios = async (req, res) => {
    try {
        const horarios = await Horario.findAll();
        res.status(200).json(horarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener un horario por ID
const getHorarioById = async (req, res) => {
    try {
        const { id } = req.params;
        const horario = await Horario.findByPk(id);
        if (!horario) {
            return res.status(404).json({ error: 'Horario no encontrado' });
        }
        res.status(200).json(horario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Actualizar un horario
const updateHorario = async (req, res) => {
    try {
        const { id } = req.params;
        const { horario } = req.body;
        
        const horarioExistente = await Horario.findByPk(id);
        if (!horarioExistente) {
            return res.status(404).json({ error: 'Horario no encontrado' });
        }
        
        await horarioExistente.update({ horario });
        res.status(200).json(horarioExistente);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar un horario
const deleteHorario = async (req, res) => {
    try {
        const { id } = req.params;
        const horario = await Horario.findByPk(id);
        
        if (!horario) {
            return res.status(404).json({ error: 'Horario no encontrado' });
        }
        
        await horario.destroy();
        res.status(200).json({ message: 'Horario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createHorario,
    getAllHorarios,
    getHorarioById,
    updateHorario,
    deleteHorario
};
