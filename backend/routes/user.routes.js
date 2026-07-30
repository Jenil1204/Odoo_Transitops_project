const router = require('express').Router();
const tripController = require('../controllers/trip.controller');
const maintenanceController = require('../controllers/maintenance.controller');
const expenseController = require('../controllers/expense.controller');

router.get('/trips', tripController.getTrips);
router.post('/trips', tripController.createTrip);
router.get('/maintenance', maintenanceController.getMaintenanceLogs);
router.post('/maintenance', maintenanceController.createMaintenanceLog);
router.get('/expenses', expenseController.getExpenseLogs);
router.post('/expenses', expenseController.createExpenseLog);

module.exports = router;
