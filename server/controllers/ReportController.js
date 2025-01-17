// const Schedule = require("../models/Schedule");
// const Enrollment = require("../models/Enrollment");
// const Trainee = require("../models/Trainee");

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
//       // Match schedules within the date range and optional filters
//       { $match: matchCriteria },

//       // Lookup related enrollments
//       {
//         $lookup: {
//           from: "enrollments",
//           localField: "_id",
//           foreignField: "schedule_id",
//           as: "enrollments",
//         },
//       },

//       // Unwind enrollments and requests
//       { $unwind: { path: "$enrollments", preserveNullAndEmptyArrays: true } },
//       {
//         $unwind: {
//           path: "$enrollments.requests",
//           preserveNullAndEmptyArrays: true,
//         },
//       },

//       // Unwind trainees
//       {
//         $unwind: {
//           path: "$enrollments.requests.trainees",
//           preserveNullAndEmptyArrays: true,
//         },
//       },

//       // Lookup trainee details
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

//       // Group data by schedule
//       {
//         $group: {
//           _id: "$_id",
//           schedule_name: { $first: "$schedule_name" },
//           start_date: { $first: "$start_date" },
//           end_date: { $first: "$end_date" },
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

//       // Sort results by start date
//       { $sort: { start_date: 1 } },
//     ]);

//     res.status(200).json(report);
//   } catch (error) {
//     console.error("Error generating report:", error);
//     res.status(500).json({ message: "Error generating report", error });
//   }
// };

// exports.consolidateReport = async (req, res) => {
//   const { startDate, endDate } = req.query;

//   if (!startDate || !endDate) {
//     return res
//       .status(400)
//       .json({ message: "Both startDate and endDate are required" });
//   }

//   try {
//     const report = await Schedule.aggregate([
//       // Match schedules within the given date range
//       {
//         $match: {
//           start_date: { $gte: new Date(startDate) },
//           end_date: { $lte: new Date(endDate) },
//         },
//       },
//       // Lookup related enrollments
//       {
//         $lookup: {
//           from: "enrollments", // Enrollment collection
//           localField: "_id",
//           foreignField: "schedule_id",
//           as: "enrollments",
//         },
//       },
//       // Unwind the enrollments array
//       { $unwind: { path: "$enrollments", preserveNullAndEmptyArrays: true } },
//       // Unwind the requests within enrollments
//       {
//         $unwind: {
//           path: "$enrollments.requests",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       // Unwind the trainees within each request
//       {
//         $unwind: {
//           path: "$enrollments.requests.trainees",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       // Lookup trainee details
//       {
//         $lookup: {
//           from: "trainees", // Trainee collection
//           localField: "enrollments.requests.trainees.trainee_id",
//           foreignField: "_id",
//           as: "trainee_details",
//         },
//       },
//       // Unwind the trainee details
//       {
//         $unwind: { path: "$trainee_details", preserveNullAndEmptyArrays: true },
//       },
//       // Group by schedule and collect data
//       {
//         $group: {
//           _id: "$_id", // Group by schedule ID
//           schedule_name: { $first: "$schedule_name" },
//           start_date: { $first: "$start_date" },
//           end_date: { $first: "$end_date" },
//           training_type: { $first: "$training_type" },
//           schedule_status: { $first: "$schedule_status" },
//           role_id: { $first: "$role_id" },
//           trainer_ids: { $first: "$trainer_id" },
//           room_id: { $first: "$room_id" },
//           trainees: {
//             $push: {
//               trainee_id: "$trainee_details._id",
//               first_name: "$trainee_details.first_name.en",
//               last_name: "$trainee_details.last_name.en",
//               phone: "$trainee_details.phone",
//               status: "$enrollments.requests.trainees.status",
//               certificate_status:
//                 "$enrollments.requests.trainees.certificate_status",
//             },
//           },
//         },
//       },
//       // Sort schedules by start_date
//       { $sort: { start_date: 1 } },
//     ]);

//     res.status(200).json(report);
//   } catch (error) {
//     console.error("Error generating report:", error);
//     res.status(500).json({ message: "Error generating report", error });
//   }
// };

const mongoose = require("mongoose");
const Schedule = require("../models/Schedule");
const Enrollment = require("../models/Enrollment");
const Trainee = require("../models/Trainee");

// Generate Report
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
      matchCriteria.role_id = roleId;
    }

    const report = await Schedule.aggregate([
      { $match: matchCriteria },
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
          training_type: { $first: "$training_type" },
          role_id: { $first: "$role_id" },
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

// Consolidate Report
// exports.consolidateReport = async (req, res) => {
//   const { startDate, endDate } = req.query;

//   if (!startDate || !endDate) {
//     return res
//       .status(400)
//       .json({ message: "Both startDate and endDate are required" });
//   }

//   try {
//     const report = await Schedule.aggregate([
//       {
//         $match: {
//           start_date: { $gte: new Date(startDate) },
//           end_date: { $lte: new Date(endDate) },
//         },
//       },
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
//           training_type: { $first: "$training_type" },
//           trainees: {
//             $push: {
//               trainee_id: "$trainee_details._id",
//               first_name: "$trainee_details.first_name.en",
//               last_name: "$trainee_details.last_name.en",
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
exports.generateConsolidatedReport = async (req, res) => {
  try {
    const reportData = await Enrollment.aggregate([
      {
        $lookup: {
          from: "schedules",
          localField: "schedule_id",
          foreignField: "_id",
          as: "schedule",
        },
      },
      { $unwind: "$schedule" },
      {
        $lookup: {
          from: "requests",
          localField: "requests.request_id",
          foreignField: "_id",
          as: "request",
        },
      },
      { $unwind: "$request" },
      { $unwind: "$request.details" },
      {
        $lookup: {
          from: "trainees",
          localField: "request.details.trainee_id",
          foreignField: "_id",
          as: "trainee",
        },
      },
      { $unwind: "$trainee" },
      {
        $lookup: {
          from: "roles",
          localField: "schedule.role_id",
          foreignField: "_id",
          as: "role",
        },
      },
      { $unwind: "$role" },
      {
        $group: {
          _id: {
            budgetYear: { $year: "$schedule.start_date" },
            role: "$role.name",
            gender: "$trainee.gender.en",
          },
          count: { $sum: 1 },
        },
      },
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
      {
        $group: {
          _id: "$_id.budgetYear",
          roles: {
            $push: {
              role: "$_id.role",
              counts: "$counts",
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          budgetYear: "$_id",
          roles: {
            $arrayToObject: {
              $map: {
                input: "$roles",
                as: "r",
                in: {
                  k: "$$r.role",
                  v: {
                    male: {
                      $ifNull: [
                        {
                          $arrayElemAt: [
                            {
                              $filter: {
                                input: "$$r.counts",
                                as: "c",
                                cond: { $eq: ["$$c.gender", "Male"] },
                              },
                            },
                            0,
                          ],
                        },
                        { count: 0 },
                      ],
                    },
                    female: {
                      $ifNull: [
                        {
                          $arrayElemAt: [
                            {
                              $filter: {
                                input: "$$r.counts",
                                as: "c",
                                cond: { $eq: ["$$c.gender", "Female"] },
                              },
                            },
                            0,
                          ],
                        },
                        { count: 0 },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        $project: {
          budgetYear: 1,
          roles: {
            $map: {
              input: { $objectToArray: "$roles" },
              as: "r",
              in: {
                role: "$$r.k",
                male: "$$r.v.male.count",
                female: "$$r.v.female.count",
                total: {
                  $add: ["$$r.v.male.count", "$$r.v.female.count"],
                },
              },
            },
          },
        },
      },
    ]);

    res.json(reportData);
  } catch (error) {
    console.error("Error generating report:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//module.exports = generateConsolidatedReport;
