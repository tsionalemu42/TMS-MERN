const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const Enrollment = require("../models/Enrollment");
const Trainee = require("../models/Trainee");
const Request = require("../models/Request");
const Role = require("../models/Role");

// Generate Report
// exports.generateReport = async (req, res) => {
//   const { startDate, endDate, trainingType, roleId } = req.query;

//   if (!startDate || !endDate) {
//     return res
//       .status(400)
//       .json({ message: "Both startDate and endDate are required" });
//   }

//   try {
//     const matchCriteria = {
//       start_date: { $gte: new Date(startDate) },
//       end_date: { $lte: new Date(endDate) },
//     };

//     if (trainingType) {
//       matchCriteria.training_type = trainingType;
//     }
//     if (roleId) {
//       matchCriteria.role_id = roleId;
//     }

//     const report = await Schedule.aggregate([
//       { $match: matchCriteria },
//       {
//         $lookup: {
//           from: "enrollments",
//           localField: "_id",
//           foreignField: "schedule_id",
//           as: "enrollments",
//         },
//       },
//       { $unwind: { path: "$enrollments", preserveNullAndEmptyArrays: true } },
//       {
//         $unwind: {
//           path: "$enrollments.requests",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       {
//         $unwind: {
//           path: "$enrollments.requests.trainees",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       {
//         $lookup: {
//           from: "trainees",
//           localField: "enrollments.requests.trainees.trainee_id",
//           foreignField: "_id",
//           as: "trainee_details",
//         },
//       },
//       {
//         $unwind: { path: "$trainee_details", preserveNullAndEmptyArrays: true },
//       },
//       {
//         $group: {
//           _id: "$_id",
//           schedule_name: { $first: "$schedule_name" },
//           start_date: { $first: "$start_date" },
//           end_date: { $first: "$end_date" },
//           schedule_status: { $first: "$schedule_status" },
//           training_type: { $first: "$training_type" },
//           role_id: { $first: "$role_id" },
//           trainees: {
//             $push: {
//               trainee_id: "$trainee_details._id",
//               name: {
//                 $concat: [
//                   "$trainee_details.first_name.en",
//                   " ",
//                   "$trainee_details.last_name.en",
//                 ],
//               },
//               phone: "$trainee_details.phone",
//               status: "$enrollments.requests.trainees.status",
//               certificate_status:
//                 "$enrollments.requests.trainees.certificate_status",
//             },
//           },
//         },
//       },
//       { $sort: { start_date: 1 } },
//     ]);

//     res.status(200).json(report);
//   } catch (error) {
//     console.error("Error generating report:", error);
//     res.status(500).json({ message: "Error generating report", error });
//   }
// };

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

//module.exports = generateConsolidatedReport;
