const express = require('express');
const router = express.Router();
const {
    getAllVehicles,
    createVehicle,
    getVehicleById,
    updateVehicle,
    deleteVehicle
} = require('../Controllers/Vehicle.Controller');
const { authMiddleware } = require('../Middleware/auth.Middleware');

// Public route to view vehicles
router.get('/', getAllVehicles);
router.get('/:id', getVehicleById);

// Protected routes (Admin/Manager only)
// Assuming 'active' check is handled in protect or separate.
// We'll protect all write routes.
router.post('/', authMiddleware, createVehicle);
router.put('/:id', authMiddleware, updateVehicle);
router.delete('/:id', authMiddleware, deleteVehicle);

module.exports = router;
