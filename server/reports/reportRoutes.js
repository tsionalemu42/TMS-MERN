const express = require("express");
const { getAllOrganizations, getAllRoles, getUniqueYears, getUpcomingSchedules } = require("./reportController");

const router = express.Router();

router.get("/organizations", getAllOrganizations);
router.get("/roles", getAllRoles);
router.get("/years", getUniqueYears);
router.get("/upcoming-schedules", getUpcomingSchedules);

module.exports = router;
