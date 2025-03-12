// routes/organizationRoutes.js
const express = require('express');
const router = express.Router();
const OrganizationController = require('../controllers/OrganizationController');

// Routes
router.post('/', OrganizationController.createOrganization);
router.get('/', OrganizationController.getOrganizations);
router.get('/:id', OrganizationController.getOrganizationById);
router.put('/:id', OrganizationController.updateOrganization);
router.delete('/:id', OrganizationController.deleteOrganization);
router.patch('/:id', OrganizationController.updateOrganization);

router.get('/dashboard/total-organizations', OrganizationController.totalOrganizations);

module.exports = router;
