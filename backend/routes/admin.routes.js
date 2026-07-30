const router = require('express').Router();
const vehicleController = require('../controllers/vehicle.controller');
const driverController = require('../controllers/driver.controller');

router.get('/vehicles', vehicleController.getVehicles);
router.post('/vehicles', vehicleController.createVehicle);
router.get('/drivers', driverController.getDrivers);
router.post('/drivers', driverController.createDriver);

module.exports = router;
