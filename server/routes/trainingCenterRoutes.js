const express = require('express');
const router = express.Router();
const trainingCenterController = require('../controllers/TrainingCenterController'); // Adjust path as needed

// Training Center Routes
router.post('/', trainingCenterController.createTrainingCenter);
router.get('/', trainingCenterController.getTrainingCenters);
router.patch('/:id', trainingCenterController.updateTrainingCenter);
router.delete('/:id', trainingCenterController.deleteTrainingCenter);

// Building Routes
router.post('/:trainingCenterId/buildings', trainingCenterController.addBuilding);
router.patch('/:trainingCenterId/buildings/:buildingId', trainingCenterController.updateBuilding);
router.delete('/:trainingCenterId/buildings/:buildingId', trainingCenterController.deleteBuilding);

// Floor Routes
router.post('/:trainingCenterId/buildings/:buildingId/floors', trainingCenterController.addFloor);
router.patch('/:trainingCenterId/buildings/:buildingId/floors/:floorId', trainingCenterController.updateFloor);
router.delete('/:trainingCenterId/buildings/:buildingId/floors/:floorId', trainingCenterController.deleteFloor);

// Room Routes
router.post('/:trainingCenterId/buildings/:buildingId/floors/:floorId/rooms', trainingCenterController.addRoom);
router.patch('/:trainingCenterId/buildings/:buildingId/floors/:floorId/rooms/:roomId', trainingCenterController.updateRoom);
router.delete('/:trainingCenterId/buildings/:buildingId/floors/:floorId/rooms/:roomId', trainingCenterController.deleteRoom);

router.get('/dashboard/count-rooms', trainingCenterController.countRooms)

module.exports = router;
