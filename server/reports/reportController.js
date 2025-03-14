const mongoose = require("mongoose");

const Organization = require("../models/Organization");
const Role = require("../models/Role");
const Schedule = require("../models/Schedule");
const Request = require("../models/Request");
const Enrollment = require('../models/Enrollment');


const getAllOrganizations = async (req, res) => {
    try {
        const organizations = await Organization.find({}, "_id org_name_en"); // org_name_am short_name_en short_name_am segment");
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

// Utility function to extract the year from an Ethiopian calendar date string
const extractYearFromECDate = (ecDate) => {
    return ecDate ? ecDate.substring(0, 4) : null;
  };
  

  // const getTrainingsReportData = async (criteria) => {
  //   const {
  //     selectedOrgs = [],
  //     selectedRoles = [],
  //     selectedYear,
  //     selectedEnrollmentStatus,
  //     selectedTrainingGroup = "",
  //   } = criteria;
  
  //   if (!selectedOrgs.length || !selectedRoles.length) {
  //     throw new Error("No data available. Please select organizations and roles.");
  //   }
  
  //   const headerInfo = {
  //     reportName: "Trainings Report",
  //     selectedOrganizations: `${selectedOrgs.length} organizations selected`,
  //     selectedRoles: `${selectedRoles.length} roles selected`,
  //     selectedYear: selectedYear,
  //     selectedEnrollmentStatus: selectedEnrollmentStatus,
  //     selectedTrainingGroup: selectedTrainingGroup,
  //   };
  
  //   const roleObjectIds = selectedRoles.map((id) => mongoose.Types.ObjectId.createFromHexString(id));
  //   const orgObjectIds = selectedOrgs.map((id) => mongoose.Types.ObjectId.createFromHexString(id));
  
  //   let aggregationPipeline = [
  //     { $lookup: { from: "schedules", localField: "schedule_id", foreignField: "_id", as: "schedule" } },
  //     { $unwind: "$schedule" },
  //     {
  //       $match: {
  //         "schedule.role_id": { $in: roleObjectIds },
  //         $expr: {
  //           $or: [
  //             {
  //               $eq: [
  //                 {
  //                   $cond: {
  //                     if: { $gt: [{ $strLenCP: { $ifNull: ["$schedule.start_date_ec", ""] } }, 0] },
  //                     then: {
  //                       $substrCP: [
  //                         { $ifNull: ["$schedule.start_date_ec", ""] },
  //                         { $subtract: [{ $strLenCP: { $ifNull: ["$schedule.start_date_ec", ""] } }, 4] },
  //                         4,
  //                       ],
  //                     },
  //                     else: null,
  //                   },
  //                 },
  //                 selectedYear,
  //               ],
  //             },
  //             {
  //               $eq: [
  //                 {
  //                   $cond: {
  //                     if: { $gt: [{ $strLenCP: { $ifNull: ["$schedule.end_date_ec", ""] } }, 0] },
  //                     then: {
  //                       $substrCP: [
  //                         { $ifNull: ["$schedule.end_date_ec", ""] },
  //                         { $subtract: [{ $strLenCP: { $ifNull: ["$schedule.end_date_ec", ""] } }, 4] },
  //                         4,
  //                       ],
  //                     },
  //                     else: null,
  //                   },
  //                 },
  //                 selectedYear,
  //               ],
  //             },
  //           ],
  //         },
  //       },
  //     },



  //     ...(selectedEnrollmentStatus === "upcoming"
  //       ? [{ $match: { "schedule.schedule_status": "upcoming" } }]
  //       : []),
  //     ...(["enrolled", "completed", "incomplete", "canceled"].includes(selectedEnrollmentStatus)
  //       ? [{ $match: { "requests.trainees.status": selectedEnrollmentStatus } }]
  //       : []),
  //     { $unwind: { path: "$requests", preserveNullAndEmptyArrays: true } },
  //     {
  //       $lookup: {
  //         from: "requests",
  //         localField: "requests.request_id",
  //         foreignField: "_id",
  //         as: "requestDetail",
  //       },
  //     },
  //     { $unwind: { path: "$requestDetail", preserveNullAndEmptyArrays: true } },
  //     { $match: { "requestDetail.org_id": { $in: orgObjectIds } } },
  //     ...(selectedEnrollmentStatus === "rejected"
  //       ? [{ $match: { "requestDetail.details.enroll_status": "rejected" } }]
  //       : []),
  //     {
  //       $lookup: {
  //         from: "organizations",
  //         localField: "requestDetail.org_id",
  //         foreignField: "_id",
  //         as: "org",
  //       },
  //     },
  //     { $unwind: { path: "$org", preserveNullAndEmptyArrays: true } },
  //     {
  //       $lookup: {
  //         from: "roles",
  //         localField: "schedule.role_id",
  //         foreignField: "_id",
  //         as: "roleData",
  //       },
  //     },
  //     { $unwind: { path: "$roleData", preserveNullAndEmptyArrays: true } },
  //     { $unwind: { path: "$requests.trainees", preserveNullAndEmptyArrays: true } },
  //     {
  //       $lookup: {
  //         from: "trainees",
  //         localField: "requests.trainees.trainee_id",
  //         foreignField: "_id",
  //         as: "trainee",
  //       },
  //     },
  //     { $unwind: { path: "$trainee", preserveNullAndEmptyArrays: true } },
  //     {
  //       $project: {
  //         traineeFullName: {
  //           $concat: [
  //             { $ifNull: ["$trainee.first_name.en", ""] },
  //             " ",
  //             { $ifNull: ["$trainee.middle_name.en", ""] },
  //             " ",
  //             { $ifNull: ["$trainee.last_name.en", ""] },
  //           ],
  //         },
  //         organization: "$org.org_name_en",
  //         requestReferenceNumber: "$requestDetail.reference_number",
  //         role: "$roleData.role_name",
  //         scheduleName: "$schedule.schedule_name",
  //         trainingDate: { $concat: ["$schedule.start_date_ec", " - ", "$schedule.end_date_ec"] },
  //         status: {
  //           $cond: {
  //             if: { $eq: [selectedEnrollmentStatus, "upcoming"] },
  //             then: "$schedule.schedule_status",
  //             else: {
  //               $ifNull: [
  //                 "$requests.trainees.status",
  //                 "$requestDetail.details.enroll_status",
  //                 "$schedule.schedule_status",
  //               ],
  //             },
  //           },
  //         },
  //       },
  //     },
  //   ];
  
  //   const groupFieldMapping = {
  //     organization: "$organization",
  //     role: "$role",
  //     schedule: "$scheduleName",
  //     request: "$requestReferenceNumber",
  //     status: "$status",
  //   };
  
  //   if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
  //     aggregationPipeline.push({
  //       $group: {
  //         _id: groupFieldMapping[selectedTrainingGroup],
  //         entries: { $push: "$$ROOT" },
  //       },
  //     });
  //   }
  
  //   const reportResult = await Enrollment.aggregate(aggregationPipeline);

  //   let responseData;
  //   if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
  //     responseData = reportResult.map((group) => ({
  //       groupName: group._id,
  //       data: group.entries,
  //     }));
  //   } else {
  //     responseData = reportResult;

  //     responseData = [...responseData, ...responseData];
  //     responseData = [...responseData, ...responseData];
  //     // responseData = [...responseData, ...responseData];
  //     // responseData = [...responseData, ...responseData];

  //   }
  
  //   return { header: headerInfo, data: responseData };
  // };


  

const getTrainingsReportData = async (criteria) => {
  const {
    selectedOrgs = [],
    selectedRoles = [],
    selectedYear,
    selectedEnrollmentStatus,
    selectedTrainingGroup = "",
  } = criteria;

  if (!selectedOrgs.length || !selectedRoles.length) {
    return { header: { reportName: "Trainings Report" }, data: [], message: "No organization or role has been selected." };
  }

  const headerInfo = {
    reportName: "Trainings Report",
    selectedOrganizations: `${selectedOrgs.length} organizations selected`,
    selectedRoles: `${selectedRoles.length} roles selected`,
    selectedYear: selectedYear,
    selectedEnrollmentStatus: selectedEnrollmentStatus,
    selectedTrainingGroup: selectedTrainingGroup,
  };

  const roleObjectIds = selectedRoles.map((id) => mongoose.Types.ObjectId.createFromHexString(id));
  const orgObjectIds = selectedOrgs.map((id) => mongoose.Types.ObjectId.createFromHexString(id));

  let matchConditions = [];

  // 1️⃣ **Filter by Enrollment Status**
  if (selectedEnrollmentStatus !== "All") {
    matchConditions.push({ "requests.trainees.status": selectedEnrollmentStatus });
  }

  // 2️⃣ **Filter Enrollments by Year (from Schedule)**
  matchConditions.push({
    $or: [
      {
        $expr: {
          $eq: [
            {
              $cond: {
                if: { $gt: [{ $strLenCP: { $ifNull: ["$schedule.start_date_ec", ""] } }, 0] },
                then: {
                  $substrCP: [
                    { $ifNull: ["$schedule.start_date_ec", ""] },
                    { $subtract: [{ $strLenCP: { $ifNull: ["$schedule.start_date_ec", ""] } }, 4] },
                    4,
                  ],
                },
                else: null,
              },
            },
            selectedYear,
          ],
        },
      },
      {
        $expr: {
          $eq: [
            {
              $cond: {
                if: { $gt: [{ $strLenCP: { $ifNull: ["$schedule.end_date_ec", ""] } }, 0] },
                then: {
                  $substrCP: [
                    { $ifNull: ["$schedule.end_date_ec", ""] },
                    { $subtract: [{ $strLenCP: { $ifNull: ["$schedule.end_date_ec", ""] } }, 4] },
                    4,
                  ],
                },
                else: null,
              },
            },
            selectedYear,
          ],
        },
      },
    ],
  });

  // 3️⃣ **Filter by Organization & Role**
  matchConditions.push({
    "requests.request_id": {
      $in: await Request.find({ org_id: { $in: orgObjectIds }, "details.role_id": { $in: roleObjectIds } }).distinct("_id"),
    },
  });

  // 🏗 **Aggregation Pipeline**
  let aggregationPipeline = [
    { $lookup: { from: "schedules", localField: "schedule_id", foreignField: "_id", as: "schedule" } },
    { $unwind: "$schedule" },
    { $match: { $and: matchConditions } },
    { $unwind: { path: "$requests", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "requests",
        localField: "requests.request_id",
        foreignField: "_id",
        as: "requestDetail",
      },
    },
    { $unwind: { path: "$requestDetail", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "organizations",
        localField: "requestDetail.org_id",
        foreignField: "_id",
        as: "org",
      },
    },
    { $unwind: { path: "$org", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "roles",
        localField: "schedule.role_id",
        foreignField: "_id",
        as: "roleData",
      },
    },
    { $unwind: { path: "$roleData", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$requests.trainees", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "trainees",
        localField: "requests.trainees.trainee_id",
        foreignField: "_id",
        as: "trainee",
      },
    },
    { $unwind: { path: "$trainee", preserveNullAndEmptyArrays: true } },
    {
      $project: {
        traineeFullName: {
          $concat: [
            { $ifNull: ["$trainee.first_name.en", ""] },
            " ",
            { $ifNull: ["$trainee.middle_name.en", ""] },
            " ",
            { $ifNull: ["$trainee.last_name.en", ""] },
          ],
        },
        organization: "$org.org_name_en",
        requestReferenceNumber: "$requestDetail.reference_number",
        role: "$roleData.role_name",
        scheduleName: "$schedule.schedule_name",
        trainingDate: { $concat: ["$schedule.start_date_ec", " - ", "$schedule.end_date_ec"] },
        status: "$requests.trainees.status",
      },
    },
  ];

  // 4️⃣ **Apply Grouping If Needed**
  const groupFieldMapping = {
    organization: "$organization",
    role: "$role",
    schedule: "$scheduleName",
    status: "$status",
  };

  if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
    aggregationPipeline.push({
      $group: {
        _id: groupFieldMapping[selectedTrainingGroup],
        entries: { $push: "$$ROOT" },
      },
    });
  }

  // 🛠 **Run Aggregation**
  const reportResult = await Enrollment.aggregate(aggregationPipeline);

  // 5️⃣ **Format Response**
  // if (!reportResult || reportResult.length === 0 ) {
  //   return { header: { reportName: "Trainings Report" }, data: [], message: "No data found for the given criteria." };
  // }

  let responseData;
  if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
    responseData = reportResult.map((group) => ({
      groupName: group._id,
      data: group.entries,
    }));
  } else {
    responseData = reportResult;
  }

  if (!responseData.length) {
    return { header: { reportName: "Trainings Report" }, data: [], message: "No data found for the given criteria." };
  }
  
  return { header: headerInfo, data: responseData };
};


module.exports = { 
    getAllOrganizations, 
    getAllRoles,
    getUniqueYears,
    getUpcomingSchedules,
    getTrainingsReportData,

};
