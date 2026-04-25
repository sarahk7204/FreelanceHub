const express = require('express');
const router = express.Router();

const {
    getServices,
    getServiceById,
    addService,
    saveService,
    hireService,
    getSaved,
    getHired
} = require('../controllers/serviceController');

// service routes
router.get('/services', getServices);
router.get('/services/:id', getServiceById);
router.post('/services', addService); // bonus: add new service

// save and hire routes
router.post('/save', saveService);
router.post('/hire', hireService);

// get saved and hired
router.get('/saved', getSaved);
router.get('/hired', getHired);

module.exports = router;