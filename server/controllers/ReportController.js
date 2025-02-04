const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const Enrollment = require("../models/Enrollment");
const Request = require("../models/Request");
const Organization = require("../models/Organization");
const Role = require("../models/Role");
exports.generateReport2 = async (req, res) => {
  try {
    const { year } = req.query;

    // // Fetch enrollments with approved trainees & completed status
   
    const numericYear = parseInt(year, 10);

    const schedules = await Schedule.find({
      start_date: {
        $gte: new Date(`${numericYear}-01-01T00:00:00.000Z`),
        $lt: new Date(`${numericYear + 1}-01-01T00:00:00.000Z`),
      },
    });
    // console.log(`Schedules found for ${numericYear}:`, schedules);
    

const enrollments = await Enrollment.find({
  approved: true,
  "requests.trainees.status": "Completed",
})
  .populate({
    path: "requests.request_id",
    populate: [
      { path: "details.role_id", model: "Role" },
      { path: "org_id", model: "Organization" },
    ],
  })
  .populate({
    path: "requests.trainees.trainee_id",
    model: "Trainee",
    select: "gender",
  })
  .populate({
    path: "schedule_id",
    match: {
      start_date: {
        $gte: new Date(`${numericYear}-01-01T00:00:00.000Z`),
        $lt: new Date(`${numericYear + 1}-01-01T00:00:00.000Z`),
      },
    },
  });

    // console.log("Filtered Enrollments for Year:", numericYear, enrollments);
    // console.log("Enrollments:", enrollments);

    if (!enrollments || enrollments.length === 0) {
      return res.json({ message: "No enrollments found", data: [] });
    }

    // Step 1: Extract Valid Roles & Organizations
    const roles = new Set();
    const organizations = new Set();

    enrollments.forEach((enrollment) => {
      console.log("Schedule Role ID:", enrollment.schedule_id?.role_id);

      enrollment.requests?.forEach((request) => {
        if (request.request_id) {
          console.log("Request Organization ID:", request.request_id.org_id?._id);

          request.request_id.details?.forEach((detail) => {
            console.log("Request Role ID:", detail.role_id?._id);
            console.log(
              "Matching?",
              detail.role_id?._id?.toString() === enrollment.schedule_id?.role_id?.toString()
            );

            if (detail.role_id?._id?.toString() === enrollment.schedule_id?.role_id?.toString()) {
              roles.add(detail.role_id?._id.toString()); // ✅ Store Role ID
              organizations.add(request.request_id.org_id?._id?.toString()); // ✅ Store Organization ID
            }
          });
        }
      });
    });

    console.log("Extracted Roles:", Array.from(roles));
    console.log("Extracted Organizations:", Array.from(organizations));

    if (roles.size === 0 || organizations.size === 0) {
      return res.json({ message: "No matching roles or organizations found", data: [] });
    }

    // Step 2: Fetch Role & Organization Names
    const roleList = await Role.find({ _id: { $in: Array.from(roles) } });
    const organizationList = await Organization.find({ _id: { $in: Array.from(organizations) } });

    // Step 3: Build Report Data
    const reportData = organizationList.map((org) => {
      const orgData = { publicBody: org.org_name_eng };

      roleList.forEach((role) => {
        const roleEnrollments = enrollments.filter((enrollment) =>
          enrollment.requests.some(
            (request) =>
              request.request_id?.org_id?._id.equals(org._id) &&
              request.request_id.details?.some((detail) => detail.role_id?._id.equals(role._id))
          )
        );

        let maleCount = 0;
        let femaleCount = 0;

        roleEnrollments.forEach((enrollment) => {
          enrollment.requests.forEach((request) => {
            request.trainees?.forEach((trainee) => {
              if (trainee.trainee_id?.gender?.en === "Male") {
                maleCount++;
              } else if (trainee.trainee_id?.gender?.en === "Female") {
                femaleCount++;
              }
            });
          });
        });

//console.log(Role: {role.role_name}, Male: {maleCount}, Female: {femaleCount});

        orgData[role.role_name] = {
          Male: maleCount,
          Female: femaleCount,
          Total: maleCount + femaleCount,
        };
      });

      return orgData;
    });

    res.json({ data: reportData, roles: roleList.map((role) => role.role_name) });

  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).send("Failed to generate report");
  }
};


