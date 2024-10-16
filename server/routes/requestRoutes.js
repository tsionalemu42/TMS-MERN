// routes/requestRoutes.js
const express = require('express');
const router = express.Router();
const RequestController = require('../controllers/RequestController');

// Routes
router.post('/', RequestController.createRequest);
router.get('/', RequestController.getAllRequests);
router.get('/:id', RequestController.getRequestById);
router.put('/:id', RequestController.updateRequest);
router.delete('/:id', RequestController.deleteRequest);

module.exports = router;
