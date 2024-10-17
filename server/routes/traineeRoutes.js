// routes/traineeRoutes.js
const express = require('express');
const router = express.Router();
const TraineeController = require('../controllers/TraineeController');

// Routes
router.post('/', TraineeController.createTrainee);
router.get('/', TraineeController.getAllTrainees);
router.get('/:id', TraineeController.getTraineeById);
router.patch('/:id', TraineeController.updateTrainee);
router.delete('/:id', TraineeController.deleteTrainee);

module.exports = router;
