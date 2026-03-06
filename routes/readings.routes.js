const express = require('express');
// Importamos las funciones del controlador de lecturas
const { getReadingsBySensor, createReading, deleteReadingsBySensor, getReadingsByTimeRange } = require('../controllers/readings.controller');

const router = express.Router();
// Definimos las rutas para las lecturas
router.get('/:sensorId', getReadingsBySensor);
router.post('/', createReading);
router.delete('/:sensorId', deleteReadingsBySensor);
router.get('/time/:sensorId', getReadingsByTimeRange);

module.exports = router;
