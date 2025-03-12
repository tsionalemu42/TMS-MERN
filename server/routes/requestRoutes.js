const express = require("express");
const router = express.Router();
const requestController = require("../controllers/RequestController");

// Request routes
router.post("/", requestController.createRequest);
router.get("/", requestController.getAllRequests);
router.get("/:id", requestController.getRequestById);
router.put("/:id", requestController.updateRequest); // Changed to PATCH
//router.delete("/:id", requestController.deleteRequest);
router.delete("/linked-request/:id", requestController.deleteRequest);

// Request Details routes
router.post("/:id/details", requestController.addRequestDetail);
router.patch("/:id/details/:detailId", requestController.updateRequestDetail); // Changed to PATCH
router.delete("/:id/details/:detailId", requestController.deleteRequestDetail);

// New route to get filtered trainees based on scheduleId
//router.get("/filtered-trainees", requestController.getFilteredRequests);
router.get("/filtered", requestController.getFilteredRequests);

router.get("/dashboard/pended-trainees", requestController.countPendedTrainees);

module.exports = router;
