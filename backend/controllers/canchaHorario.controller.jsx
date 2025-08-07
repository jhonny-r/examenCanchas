const CanchaHorario = require('../models/canchaHorario.model.jsx');
const Cancha = require('../models/cancha.model.jsx');
const Horario = require('../models/horario.model.jsx');

// Crear una nueva relación cancha-horario
const createCanchaHorario = async (req, res) => {
    try {
        const { canchaId, horarioId } = req.body;
        // Verificar si ya existe la relación
        const exists = await CanchaHorario.findOne({
            where: { canchaId, horarioId }
        });
        if (exists) {
            return res.status(400).json({ error: 'Cancha ocupada en este horario' });
        }
        const canchaHorario = await CanchaHorario.create({ canchaId, horarioId });
        res.status(201).json(canchaHorario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener todas las relaciones cancha-horario
const getAllCanchaHorarios = async (req, res) => {
    try {
        const canchaHorarios = await CanchaHorario.findAll({
            include: [
                { model: Cancha, as: 'cancha' },
                { model: Horario, as: 'horario' }
            ]
        });
        res.status(200).json(canchaHorarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener una relación cancha-horario por ID
const getCanchaHorarioById = async (req, res) => {
    try {
        const { id } = req.params;
        const canchaHorario = await CanchaHorario.findByPk(id, {
            include: [
                { model: Cancha, as: 'cancha' },
                { model: Horario, as: 'horario' }
            ]
        });
        if (!canchaHorario) {
            return res.status(404).json({ error: 'Relación cancha-horario no encontrada' });
        }
        res.status(200).json(canchaHorario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Actualizar una relación cancha-horario
const updateCanchaHorario = async (req, res) => {
    try {
        const { id } = req.params;
        const { canchaId, horarioId } = req.body;
        
        const canchaHorario = await CanchaHorario.findByPk(id);
        if (!canchaHorario) {
            return res.status(404).json({ error: 'Relación cancha-horario no encontrada' });
        }
        
        await canchaHorario.update({ canchaId, horarioId });
        res.status(200).json(canchaHorario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar una relación cancha-horario
const deleteCanchaHorario = async (req, res) => {
    try {
        const { id } = req.params;
        const canchaHorario = await CanchaHorario.findByPk(id);
        
        if (!canchaHorario) {
            return res.status(404).json({ error: 'Relación cancha-horario no encontrada' });
        }
        
        await canchaHorario.destroy();
        res.status(200).json({ message: 'Relación cancha-horario eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener horarios disponibles para una cancha específica
const getHorariosByCancha = async (req, res) => {
    try {
        const { canchaId } = req.params;
        const canchaHorarios = await CanchaHorario.findAll({
            where: { canchaId },
            include: [
                { model: Horario, as: 'horario' }
            ]
        });
        res.status(200).json(canchaHorarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};





module.exports = {
    createCanchaHorario,
    getAllCanchaHorarios,
    getCanchaHorarioById,
    updateCanchaHorario,
    deleteCanchaHorario,
    getHorariosByCancha
};
