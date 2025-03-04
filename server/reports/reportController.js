const Organization = require("../models/Organization");
const Role = require("../models/Role");
const Schedule = require("../models/Schedule");
const Request = require("../models/Request");

const getAllOrganizations = async (req, res) => {
    try {
        const organizations = await Organization.find({}, "_id org_name_eng"); // org_name_am short_name_en short_name_am segment");
        res.json(organizations);
    } catch (error) {
        console.error("Error fetching organizations:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find({}, "_id role_name"); 
        res.json(roles);
    } catch (error) {
        console.error("Error fetching roles:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getUniqueYears = async (req, res) => {
    try {
        // Fetch years from request_date_ec in Request model
        const requestYears = await Request.distinct("request_date_ec");

        // Fetch years from start_date_ec and end_date_ec in Schedule model
        const scheduleYears = await Schedule.distinct("start_date_ec");
        const endYears = await Schedule.distinct("end_date_ec");

        // Extract the year part (yyyy) from all date fields
        const extractYear = (dateStr) => dateStr.split("/")[2]; // Assuming format is 'dd/mm/yyyy'

        let allYears = [
            ...requestYears.map(extractYear),
            ...scheduleYears.map(extractYear),
            ...endYears.map(extractYear)
        ];

        // Remove duplicates and sort in descending order
        const uniqueYears = [...new Set(allYears)].sort((a, b) => b - a);

        res.status(200).json({ years: uniqueYears });
    } catch (error) {
        console.error("Error fetching unique years:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getUpcomingSchedules = async (req, res) => {
    try {
        const currentDate = new Date(); 

        const schedules = await Schedule.find(
            { end_date_ec: {$gte: currentDate.toISOString() } }, 
            { _id: 1, schedule_name: 1 }
        );

        return res.status(200).json(schedules);
    } catch (error) {
        console.log("Error fetching upcoming schedules:", error);
        return res.status(500).json(
            { error: "Internal Server Error" }
        );
    }
}

module.exports = { 
    getAllOrganizations, 
    getAllRoles,
    getUniqueYears,
    getUpcomingSchedules,

};
