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
          console.log(
            "Request Organization ID:",
            request.request_id.org_id?._id
          );

          request.request_id.details?.forEach((detail) => {
            console.log("Request Role ID:", detail.role_id?._id);
            console.log(
              "Matching?",
              detail.role_id?._id?.toString() ===
                enrollment.schedule_id?.role_id?.toString()
            );

            if (
              detail.role_id?._id?.toString() ===
              enrollment.schedule_id?.role_id?.toString()
            ) {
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
      return res.json({
        message: "No matching roles or organizations found",
        data: [],
      });
    }

    // Step 2: Fetch Role & Organization Names
    const roleList = await Role.find({ _id: { $in: Array.from(roles) } });
    const organizationList = await Organization.find({
      _id: { $in: Array.from(organizations) },
    });

    // Step 3: Build Report Data
    const reportData = organizationList.map((org) => {
      const orgData = { publicBody: org.org_name_eng };

      roleList.forEach((role) => {
        const roleEnrollments = enrollments.filter((enrollment) =>
          enrollment.requests.some(
            (request) =>
              request.request_id?.org_id?._id.equals(org._id) &&
              request.request_id.details?.some((detail) =>
                detail.role_id?._id.equals(role._id)
              )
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

    res.json({
      data: reportData,
      roles: roleList.map((role) => role.role_name),
    });
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).send("Failed to generate report");
  }
};

exports.generateReport = async (req, res) => {
  const { startDate, endDate, trainingType, roleId } = req.query;

  if (!startDate || !endDate) {
    return res
      .status(400)
      .json({ message: "Both startDate and endDate are required" });
  }

  try {
    const matchCriteria = {
      start_date: { $gte: new Date(startDate) },
      end_date: { $lte: new Date(endDate) },
    };

    if (trainingType) {
      matchCriteria.training_type = trainingType;
    }
    if (roleId) {
      matchCriteria.role_id = mongoose.Types.ObjectId(roleId);
    }

    const report = await Schedule.aggregate([
      { $match: matchCriteria },
      {
        $lookup: {
          from: "roles",
          localField: "role_id",
          foreignField: "_id",
          as: "role",
        },
      },
      { $unwind: "$role" },
      {
        $lookup: {
          from: "enrollments",
          localField: "_id",
          foreignField: "schedule_id",
          as: "enrollments",
        },
      },
      { $unwind: { path: "$enrollments", preserveNullAndEmptyArrays: true } },
      {
        $unwind: {
          path: "$enrollments.requests",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $unwind: {
          path: "$enrollments.requests.trainees",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "trainees",
          localField: "enrollments.requests.trainees.trainee_id",
          foreignField: "_id",
          as: "trainee_details",
        },
      },
      {
        $unwind: { path: "$trainee_details", preserveNullAndEmptyArrays: true },
      },
      {
        $group: {
          _id: "$_id",
          schedule_name: { $first: "$schedule_name" },
          start_date: { $first: "$start_date" },
          end_date: { $first: "$end_date" },
          schedule_status: { $first: "$schedule_status" },
          training_type: { $first: "$training_type" },
          role_name: { $first: "$role.role_name" },
          trainees: {
            $push: {
              trainee_id: "$trainee_details._id",
              name: {
                $concat: [
                  "$trainee_details.first_name.en",
                  " ",
                  "$trainee_details.last_name.en",
                ],
              },
              phone: "$trainee_details.phone",
              status: "$enrollments.requests.trainees.status",
              certificate_status:
                "$enrollments.requests.trainees.certificate_status",
            },
          },
        },
      },
      { $sort: { start_date: 1 } },
    ]);

    res.status(200).json(report);
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ message: "Error generating report", error });
  }
};

exports.generateConsolidatedReport = async (req, res) => {
  try {
    const reportData = await Enrollment.aggregate([
      // Match only approved enrollments
      {
        $match: {
          approved: true,
        },
      },
      // Unwind the requests array
      { $unwind: "$requests" },
      // Unwind the trainees array within requests
      { $unwind: "$requests.trainees" },
      // Filter for trainees with status "Completed"
      {
        $match: {
          "requests.trainees.status": "Completed",
        },
      },
      // Lookup schedule data
      {
        $lookup: {
          from: "schedules",
          localField: "schedule_id",
          foreignField: "_id",
          as: "schedule",
        },
      },
      { $unwind: "$schedule" },
      // Lookup role data
      {
        $lookup: {
          from: "roles",
          localField: "schedule.role_id",
          foreignField: "_id",
          as: "role",
        },
      },
      { $unwind: "$role" },
      // Lookup trainee details
      {
        $lookup: {
          from: "trainees",
          localField: "requests.trainees.trainee_id",
          foreignField: "_id",
          as: "trainee",
        },
      },
      { $unwind: "$trainee" },
      // Group by budgetYear, role, and gender to calculate counts
      {
        $group: {
          _id: {
            budgetYear: { $year: "$schedule.start_date" },
            role: "$role.role_name",
            gender: "$trainee.gender.en",
          },
          count: { $sum: 1 },
        },
      },
      // Restructure data to group by budgetYear and roles
      {
        $group: {
          _id: {
            budgetYear: "$_id.budgetYear",
            role: "$_id.role",
          },
          counts: {
            $push: {
              gender: "$_id.gender",
              count: "$count",
            },
          },
        },
      },
      // Calculate totalMale, totalFemale, and totalSum for each budgetYear
      {
        $group: {
          _id: "$_id.budgetYear",
          roles: {
            $push: {
              role: "$_id.role",
              counts: "$counts",
            },
          },
          totalMale: {
            $sum: {
              $reduce: {
                input: {
                  $filter: {
                    input: "$counts",
                    as: "count",
                    cond: { $eq: ["$$count.gender", "Male"] },
                  },
                },
                initialValue: 0,
                in: { $add: ["$$value", "$$this.count"] },
              },
            },
          },
          totalFemale: {
            $sum: {
              $reduce: {
                input: {
                  $filter: {
                    input: "$counts",
                    as: "count",
                    cond: { $eq: ["$$count.gender", "Female"] },
                  },
                },
                initialValue: 0,
                in: { $add: ["$$value", "$$this.count"] },
              },
            },
          },
        },
      },
      // Add a totalSum field (sum of totalMale and totalFemale)
      {
        $addFields: {
          totalSum: { $add: ["$totalMale", "$totalFemale"] },
        },
      },
      // Restructure the final output
      {
        $project: {
          _id: 0,
          budgetYear: "$_id",
          roles: 1,
          totalMale: 1,
          totalFemale: 1,
          totalSum: 1,
        },
      },
    ]);

    res.json(reportData);
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Generate Trained List Report
exports.getTrainedListReport = async (req, res) => {
  try {
    const { organization, traineeName, startDate, endDate } = req.query;

    let filter = { approved: true };

    // Organization Filter
    if (organization) {
      filter["requests.request_id.org_id"] = organization;
    }

    // Trainee Name Filter (Case-insensitive search)
    if (traineeName) {
      filter["requests.trainees.trainee_id.first_name.en"] = {
        $regex: traineeName,
        $options: "i",
      };
    }

    // Date Range Filter for Schedule
    if (startDate && endDate) {
      filter["schedule_id.start_date"] = { $gte: new Date(startDate) };
      filter["schedule_id.end_date"] = { $lte: new Date(endDate) };
    }

    console.log("Applied Filters:", filter);

    const enrollments = await Enrollment.find(filter)
      .populate({
        path: "schedule_id",
        select: "schedule_name start_date end_date role_id training_type",
        populate: {
          path: "role_id",
          select: "role_name",
        },
      })
      .populate({
        path: "requests.request_id",
        select: "org_id request_date details",
        populate: {
          path: "org_id",
          select: "org_name_eng org_name_am",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name gender phone job_detail",
      });

    const report = enrollments.map((enrollment, index) => {
      return {
        No: index + 1,
        Organization:
          enrollment.requests[0]?.request_id?.org_id?.org_name_eng || "N/A",
        Responsibility:
          enrollment.requests[0]?.trainees[0]?.trainee_id?.job_detail?.[0]
            ?.responsibility || "N/A",
        Role: enrollment.schedule_id?.role_id?.role_name || "N/A",
        TraineeFullName: `${
          enrollment.requests[0]?.trainees[0]?.trainee_id?.first_name.en || ""
        } 
                          ${
                            enrollment.requests[0]?.trainees[0]?.trainee_id
                              ?.middle_name.en || ""
                          } 
                          ${
                            enrollment.requests[0]?.trainees[0]?.trainee_id
                              ?.last_name.en || ""
                          }`,
        Gender:
          enrollment.requests[0]?.trainees[0]?.trainee_id?.gender?.en || "N/A",
        ScheduleDate: `${new Date(
          enrollment.schedule_id?.start_date
        ).toLocaleDateString()} - 
                       ${new Date(
                         enrollment.schedule_id?.end_date
                       ).toLocaleDateString()}`,
        Phone: enrollment.requests[0]?.trainees[0]?.trainee_id?.phone || "N/A",
      };
    });

    res.status(200).json({ success: true, data: report });
  } catch (error) {
    console.error("Error generating trained list report:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// exports.getEnrolledTraineesReport = async (req, res) => {
//   try {
//     const { schedule_id } = req.params;
//     console.log("Fetching enrolled trainees report for schedule:", schedule_id);

//     // Query enrollments by the selected schedule
//     const enrollments = await Enrollment.find({ schedule_id })
//       // Populate schedule to get the role info (via schedule.role_id -> role.role_name)
//       .populate({
//         path: "schedule_id",
//         select: "role_id",
//         populate: {
//           path: "role_id",
//           select: "role_name",
//         },
//       })
//       // Populate the Request to get organization details
//       .populate({
//         path: "requests.request_id",
//         populate: {
//           path: "org_id",
//           select: "org_name_eng org_name_am focal_person location",
//         },
//         select: "reference_number request_date org_id",
//       })
//       // Populate Trainee details (for full name)
//       .populate({
//         path: "requests.trainees.trainee_id",
//         select: "first_name middle_name last_name phone email",
//       });

//     console.log("Enrollments found:", enrollments.length);

//     // Build report data: one entry per enrolled trainee
//     const reportData = [];
//     enrollments.forEach((enrollment) => {
//       // Get Role from the Schedule model (via populated schedule_id.role_id.role_name)
//       const scheduleRole = enrollment.schedule_id?.role_id?.role_name || "N/A";

//       enrollment.requests.forEach((request) => {
//         // Filter only trainees with status "Enrolled"
//         request.trainees
//           .filter((trainee) => trainee.status === "Enrolled")
//           .forEach((trainee) => {
//             // Extract Organization from the Request model
//             const organizationName =
//               request.request_id?.org_id?.org_name_eng || "Unknown";

//             // Construct the full name using Trainee details
//             const fullName = `${trainee.trainee_id?.first_name.en} ${trainee.trainee_id?.middle_name.en || ""} ${trainee.trainee_id?.last_name.en}`.trim();

//             reportData.push({
//               role: scheduleRole,
//               organization: organizationName,
//               full_name: fullName,
//             });
//           });
//       });
//     });

//     console.log("Report Data:", reportData.length);
//     res.status(200).json({ success: true, data: reportData });
//   } catch (error) {
//     console.error("Error fetching enrolled trainees report:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

exports.getEnrolledTraineesReport = async (req, res) => {
  try {
    const { schedule_id } = req.params;
    console.log("Fetching enrolled trainees report for schedule:", schedule_id);

    // Find enrollments matching the schedule_id and populate nested references
    const enrollments = await Enrollment.find({ schedule_id })
      .populate({
        path: "schedule_id",
        select: "role_id",
        populate: {
          path: "role_id",
          select: "role_name",
        },
      })
      .populate({
        path: "requests.request_id",
        select: "reference_number request_date org_id",
        populate: {
          path: "org_id",
          select: "org_name_eng org_name_am focal_person location",
        },
      })
      .populate({
        path: "requests.trainees.trainee_id",
        select: "first_name middle_name last_name phone email",
      });

    console.log("Enrollments found:", enrollments.length);
    if (enrollments.length === 0) {
      console.log("No enrollments found for schedule:", schedule_id);
    } else {
      // Log details of each request and trainee status for debugging
      enrollments.forEach((enrollment, eIndex) => {
        console.log(`Enrollment ${eIndex}: _id=${enrollment._id}`);
        enrollment.requests.forEach((request, rIndex) => {
          console.log(`  Request ${rIndex}: request_id=${JSON.stringify(request.request_id)}`);
          request.trainees.forEach((tObj, tIndex) => {
            console.log(`    Trainee ${tIndex}: status=${tObj.status}`);
          });
        });
      });
    }

    // Build report data: one entry per trainee with status "Enrolled"
    const reportData = [];
    enrollments.forEach((enrollment) => {
      // Get Role from the Schedule (if populated); if not, fallback to "N/A"
      const scheduleRole =
        enrollment.schedule_id &&
        enrollment.schedule_id.role_id &&
        enrollment.schedule_id.role_id.role_name
          ? enrollment.schedule_id.role_id.role_name
          : "N/A";

      enrollment.requests.forEach((request) => {
        request.trainees.forEach((traineeObj) => {
          // Check for "Enrolled" status (case sensitive)
          if (traineeObj.status === "Enrolled") {
            const organizationName =
              request.request_id &&
              request.request_id.org_id &&
              request.request_id.org_id.org_name_eng
                ? request.request_id.org_id.org_name_eng
                : "Unknown";
            const fullName = `${traineeObj.trainee_id && traineeObj.trainee_id.first_name ? traineeObj.trainee_id.first_name.en : ""} ${traineeObj.trainee_id && traineeObj.trainee_id.middle_name ? traineeObj.trainee_id.middle_name.en : ""} ${traineeObj.trainee_id && traineeObj.trainee_id.last_name ? traineeObj.trainee_id.last_name.en : ""}`.trim();

            reportData.push({
              role: scheduleRole,
              organization: organizationName,
              full_name: fullName,
            });
          }
        });
      });
    });

    console.log("Report Data Count:", reportData.length);
    res.status(200).json({ success: true, data: reportData });
  } catch (error) {
    console.error("Error fetching enrolled trainees report:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


