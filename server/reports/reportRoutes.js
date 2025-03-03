const express = require("express");
const { getAllOrganizations, getAllRoles, getUniqueYears } = require("./reportController");

const router = express.Router();

router.get("/organizations", getAllOrganizations);
router.get("/roles", getAllRoles);
router.get("/years", getUniqueYears);

module.exports = router;
