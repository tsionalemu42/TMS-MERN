// routes/moduleRoutes.js
const express = require('express');
const router = express.Router();
const ModuleController = require('../controllers/ModuleController');

// Routes
router.post('/', ModuleController.createModule);
router.get('/', ModuleController.getAllModules);
router.get('/:id', ModuleController.getModuleById);
router.patch('/:id', ModuleController.updateModule);
router.delete('/:id', ModuleController.deleteModule);

router.get('/dashboard/total-courses', ModuleController.countCourses);
module.exports = router;
