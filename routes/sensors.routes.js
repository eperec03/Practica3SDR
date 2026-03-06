const express = require('express');
// Importamos las funciones del controlador de sensores 
const { getAllSensors, createSensor, getSensorById, updateSensor, deleteSensor } = require('../controllers/sensor.controller');
// Creamos un router de Express, que es un objeto que nos permite definir rutas de manera modular.
const router = express.Router();
// Definimos las rutas
router.get('/', getAllSensors);
router.post('/', createSensor);
router.get('/:id', getSensorById);
router.put('/:id', updateSensor);
router.delete('/:id', deleteSensor);

module.exports = router;
