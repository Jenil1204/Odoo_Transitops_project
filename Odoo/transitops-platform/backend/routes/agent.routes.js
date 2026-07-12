const router = require('express').Router();
const tripController = require('../controllers/trip.controller');
const expenseController = require('../controllers/expense.controller');

router.get('/trips', tripController.getTrips);
router.post('/fuel-logs', expenseController.createExpenseLog);

module.exports = router;
