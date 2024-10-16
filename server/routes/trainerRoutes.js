// routes/trainerRoutes.js
const express = require('express');
const router = express.Router();
const TrainerController = require('../controllers/TrainerController');

// Routes
router.post('/', TrainerController.createTrainer);
router.get('/', TrainerController.getAllTrainers);
router.get('/:id', TrainerController.getTrainerById);
router.put('/:id', TrainerController.updateTrainer);
router.delete('/:id', TrainerController.deleteTrainer);

module.exports = router;
