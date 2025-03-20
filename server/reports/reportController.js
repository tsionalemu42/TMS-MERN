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
        const roles = await Role.find({}, "_id role_name.en"); 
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
};
  

const getTrainingsReportData = async (criteria) => {
  const {
    selectedOrgs = [],
    selectedRoles = [],
    selectedYear,
    selectedMonthFrom,
    selectedMonthTo,
    selectedEnrollmentStatus,
    selectedTrainingGroup = "None",
    selectedReportHeader,
  } = criteria;

  // Convert criteria to numbers
  const numericYear = parseInt(selectedYear, 10);
  const numericMonthFrom = parseInt(selectedMonthFrom, 10);
  const numericMonthTo = parseInt(selectedMonthTo, 10);

  const monthOrder = [11, 12, 13, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const monthLabels = ["Meskerem", "Tikimt", "Hidar", 
                        "Tahisas", "Tir", "Yekatit", 
                        "Megabit", "Miazia", "Ginbot", 
                        "Sene", "Hamle", "Nehase", "Pagume", 
                        
                      ];

  // Validate the fiscal order using monthOrder indices
  const fromIndex = monthOrder.indexOf(numericMonthFrom);
  const toIndex = monthOrder.indexOf(numericMonthTo);
  if (fromIndex > toIndex) {
    return {
      header: { reportName: "Trainings Report" },
      data: [],
      message: "Invalid month range selection. Please select month range correctly."
    };
  }
  if (!selectedOrgs.length || !selectedRoles.length) {
    return {
      header: { reportName: "Trainings Report" },
      data: [],
      message: "No organization or role has been selected."
    };
  }

  const headerInfo = {
    reportHeader: selectedReportHeader,
    reportName: "Trainings Report",
    selectedYear: numericYear,
    monthRange: `${monthLabels.at(numericMonthFrom - 1)} - ${monthLabels.at(numericMonthTo - 1)}`,
    selectedOrganizations: `${selectedOrgs.length} organizations selected`,
    selectedRoles: `${selectedRoles.length} roles selected`,
    selectedEnrollmentStatus: selectedEnrollmentStatus,
    selectedTrainingGroup: selectedTrainingGroup,
  };

  const headerLabels = {
    selectedYear: "Fiscal Year",
    monthRange: "Month Range",
    selectedOrganizations: "Organizations",
    selectedRoles: "Roles",
    selectedEnrollmentStatus: "Enrollment Status",
    selectedTrainingGroup: "Grouped By",
  };

  const roleObjectIds = selectedRoles.map((id) =>
    mongoose.Types.ObjectId.createFromHexString(id)
  );
  const orgObjectIds = selectedOrgs.map((id) =>
    mongoose.Types.ObjectId.createFromHexString(id)
  );

  let matchConditions = [];

  // 1️⃣ Filter by Enrollment Status
  if (selectedEnrollmentStatus !== "All") {
    matchConditions.push({ "requests.trainees.status": selectedEnrollmentStatus });
  }

  // 2️⃣ Filter Enrollments by Year using schedule.end_date_ec (extract last 4 characters)
  matchConditions.push({
    $expr: {
      $in: [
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
            else: null
          },
        },
        [selectedYear, selectedYear - 1],
      ],
    },
  });

  // 3️⃣ Filter by Organization & Role
  matchConditions.push({
    "requests.request_id": {
      $in: await Request.find({
        org_id: { $in: orgObjectIds },
        "details.role_id": { $in: roleObjectIds }
      }).distinct("_id")
    }
  });

  // 🏗 Build Aggregation Pipeline (up to $project remains unchanged)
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
        as: "requestDetail"
      }
    },
    { $unwind: { path: "$requestDetail", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "organizations",
        localField: "requestDetail.org_id",
        foreignField: "_id",
        as: "org"
      }
    },
    { $unwind: { path: "$org", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "roles",
        localField: "schedule.role_id",
        foreignField: "_id",
        as: "roleData"
      }
    },
    { $unwind: { path: "$roleData", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$requests.trainees", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "trainees",
        localField: "requests.trainees.trainee_id",
        foreignField: "_id",
        as: "trainee"
      }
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
            { $ifNull: ["$trainee.last_name.en", ""] }
          ]
        },
        organization: "$org.org_name_en",
        requestReferenceNumber: "$requestDetail.reference_number",
        role: "$roleData.role_name.en",
        scheduleName: "$schedule.schedule_name",
        trainingDate: { $concat: ["$schedule.start_date_ec", " - ", "$schedule.end_date_ec"] },
        status: "$requests.trainees.status",
        // Extract year from schedule.end_date_ec ("dd/mm/yyyy")
        extractedYear: { $toInt: { $substrCP: [ "$schedule.end_date_ec", 6, 4 ] } },
        // Extract month from schedule.end_date_ec (positions 3-4)
        extractedMonth: { $toInt: { $substrCP: [ "$schedule.end_date_ec", 3, 2 ] } }
      }
    },
    // 4️⃣ Apply Month Range Filtering based on redesigned logic
    {
      $match: {
        $expr: {
          $cond: [
            // If both lower and upper criteria fall in the same group:
            {
              $eq: [
                { $cond: [ { $gte: [ numericMonthFrom, 11 ] }, "prev", "curr" ] },
                { $cond: [ { $gte: [ numericMonthTo, 11 ] }, "prev", "curr" ] }
              ]
            },
            // Then apply a single-year condition:
            {
              $and: [
                { $eq: [
                    "$extractedYear",
                    { $cond: [ { $gte: [ numericMonthFrom, 11 ] },
                              { $subtract: [ numericYear, 1 ] },
                              numericYear
                            ]
                    }
                ] },
                { $gte: [ "$extractedMonth", numericMonthFrom ] },
                { $lte: [ "$extractedMonth", numericMonthTo ] }
              ]
            },
            // Else (spanning scenario) apply the union of two conditions:
            {
              $or: [
                // Documents from the previous year (for lower-bound months)
                {
                  $and: [
                    { $eq: [ "$extractedYear", { $subtract: [ numericYear, 1 ] } ] },
                    { $gte: [ "$extractedMonth", numericMonthFrom ] }
                  ]
                },
                // Documents from the current year (for upper-bound months)
                {
                  $and: [
                    { $eq: [ "$extractedYear", numericYear ] },
                    { $lte: [ "$extractedMonth", numericMonthTo ] }
                  ]
                }
              ]
            }
          ]
        }
      }
    }
    
    
  ];

  // 5️⃣ Apply Grouping If Needed
  const groupFieldMapping = {
    organization: "$organization",
    request: "$requestReferenceNumber",
    role: "$role",
    schedule: "$scheduleName",
    status: "$status"
  };

  if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
    aggregationPipeline.push({
      $group: {
        _id: {
          $cond: {
            if: {
              $or: [
                { $eq: [groupFieldMapping[selectedTrainingGroup], null] },
                { $eq: [groupFieldMapping[selectedTrainingGroup], ""] },
                { $eq: [groupFieldMapping[selectedTrainingGroup], "None"] }
              ]
            },
            then: "Ungrouped",
            else: groupFieldMapping[selectedTrainingGroup]
          }
        },
        entries: { $push: "$$ROOT" }
      }
    });
  }

  // 🛠 Run Aggregation
  const reportResult = await Enrollment.aggregate(aggregationPipeline);

  let responseData;
  if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
    responseData = reportResult.reduce((acc, group) => {
      let groupName = group._id;
      if (!groupName || (typeof groupName === "string" && groupName.trim() === "") || groupName === "None") {
        groupName = "Ungrouped";
      }
      let existingGroup = acc.find((g) => g.groupName === groupName);
      if (existingGroup) {
        existingGroup.data.push(...group.entries);
      } else {
        acc.push({
          groupName: groupName,
          data: group.entries,
        });
      }
      return acc;
    }, []);
  } else {
    responseData = reportResult;
  }

  if (!responseData.length) {
    return {
      header: { reportName: "Trainings Report" },
      data: [],
      message: "No data found for the given criteria."
    };
  }
  
  return { headerInfo: headerInfo, headerLabels: headerLabels, data: responseData };
};




// const getTrainingsReportData = async (criteria) => {
//   const {
//     selectedOrgs = [],
//     selectedRoles = [],
//     selectedYear,
//     selectedMonthFrom,
//     selectedMonthTo,
//     selectedEnrollmentStatus,
//     selectedTrainingGroup = "None",
//     selectedReportHeader,
//   } = criteria;

//   const monthOrder = [11, 12, 13, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//   // Get index of the selected months in the custom order
//   const fromIndex = monthOrder.indexOf(selectedMonthFrom);
//   const toIndex = monthOrder.indexOf(selectedMonthTo);
  
//   // Validate if selectedMonthTo comes after or is the same as selectedMonthFrom
//   if (fromIndex > toIndex) {
//     return { header: { reportName: "Trainings Report" }, data: [], message: "Invalid month range selection. Please select month range correctly." };
//   }
  
//   if (!selectedOrgs.length || !selectedRoles.length) {
//     return { header: { reportName: "Trainings Report" }, data: [], message: "No organization or role has been selected." };
//   }

//   const headerInfo = {
//     reportHeader: selectedReportHeader,
//     reportName: "Trainings Report",
//     selectedYear: selectedYear,
//     monthRange: `${selectedMonthFrom} - ${selectedMonthTo}`,
//     selectedOrganizations: `${selectedOrgs.length} organizations selected`,
//     selectedRoles: `${selectedRoles.length} roles selected`,
//     selectedEnrollmentStatus: selectedEnrollmentStatus,
//     selectedTrainingGroup: selectedTrainingGroup,
//   };

//   const headerLabels = {
//     selectedYear: "Year",
//     monthRange: "Month Range",
//     selectedOrganizations: "Organizations",
//     selectedRoles: "Roles",
//     selectedEnrollmentStatus: "Enrollment Status",
//     selectedTrainingGroup: "Grouped By",
//   };
  

//   const roleObjectIds = selectedRoles.map((id) => mongoose.Types.ObjectId.createFromHexString(id));
//   const orgObjectIds = selectedOrgs.map((id) => mongoose.Types.ObjectId.createFromHexString(id));

//   let matchConditions = [];

//   // 1️⃣ **Filter by Enrollment Status**
//   if (selectedEnrollmentStatus !== "All") {
//     matchConditions.push({ "requests.trainees.status": selectedEnrollmentStatus });
//   }

//   // 2️⃣ **Filter Enrollments by Year (from Schedule)**
//   matchConditions.push({
//     $or: [
//       {
//         $expr: {
//           $eq: [
//             {
//               $cond: {
//                 if: { $gt: [{ $strLenCP: { $ifNull: ["$schedule.start_date_ec", ""] } }, 0] },
//                 then: {
//                   $substrCP: [
//                     { $ifNull: ["$schedule.start_date_ec", ""] },
//                     { $subtract: [{ $strLenCP: { $ifNull: ["$schedule.start_date_ec", ""] } }, 4] },
//                     4,
//                   ],
//                 },
//                 else: null,
//               },
//             },
//             selectedYear,
//           ],
//         },
//       },
//       {
//         $expr: {
//           $eq: [
//             {
//               $cond: {
//                 if: { $gt: [{ $strLenCP: { $ifNull: ["$schedule.end_date_ec", ""] } }, 0] },
//                 then: {
//                   $substrCP: [
//                     { $ifNull: ["$schedule.end_date_ec", ""] },
//                     { $subtract: [{ $strLenCP: { $ifNull: ["$schedule.end_date_ec", ""] } }, 4] },
//                     4,
//                   ],
//                 },
//                 else: null,
//               },
//             },
//             selectedYear,
//           ],
//         },
//       },
//     ],
//   });

//   // 3️⃣ **Filter by Organization & Role**
//   matchConditions.push({
//     "requests.request_id": {
//       $in: await Request.find({ org_id: { $in: orgObjectIds }, "details.role_id": { $in: roleObjectIds } }).distinct("_id"),
//     },
//   });

//   // 🏗 **Aggregation Pipeline**
//   let aggregationPipeline = [
//     { $lookup: { from: "schedules", localField: "schedule_id", foreignField: "_id", as: "schedule" } },
//     { $unwind: "$schedule" },
//     { $match: { $and: matchConditions } },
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
//         role: "$roleData.role_name.en",
//         scheduleName: "$schedule.schedule_name",
//         trainingDate: { $concat: ["$schedule.start_date_ec", " - ", "$schedule.end_date_ec"] },
//         status: "$requests.trainees.status",
//       },
//     },
//   ];

//   // 4️⃣ **Apply Grouping If Needed**
//   const groupFieldMapping = {
//     organization: "$organization",
//     request: "$requestReferenceNumber",
//     role: "$role",
//     schedule: "$scheduleName",
//     status: "$status",
//   };

//   if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
//     aggregationPipeline.push({
//       $group: {
//         _id: {
//           $cond: {
//             if: {
//               $or: [
//                 { $eq: [ groupFieldMapping[selectedTrainingGroup], null ] },
//                 { $eq: [ groupFieldMapping[selectedTrainingGroup], "" ] },
//                 { $eq: [ groupFieldMapping[selectedTrainingGroup], "None" ] }
//               ]
//             },
//             then: "Ungrouped",
//             else: groupFieldMapping[selectedTrainingGroup]
//           }
//         },
//         entries: { $push: "$$ROOT" }
//       }
//     });
//   }

//   // 🛠 **Run Aggregation**
//   const reportResult = await Enrollment.aggregate(aggregationPipeline);

//   let responseData;
//   if (selectedTrainingGroup && groupFieldMapping[selectedTrainingGroup]) {
//     responseData = reportResult.reduce((acc, group) => {
//       // Use the group key from _id, then verify its validity.
//       let groupName = group._id;
//       if (!groupName || (typeof groupName === 'string' && groupName.trim() === "") || groupName === "None") {
//         groupName = "Ungrouped";
//       }
      
//       let existingGroup = acc.find((g) => g.groupName === groupName);
    
//       if (existingGroup) {
//         existingGroup.data.push(...group.entries);
//       } else {
//         acc.push({
//           groupName: groupName,
//           data: group.entries,
//         });
//       }    
//       return acc;
//     }, []);
//   } else {
//     responseData = reportResult;
//   }

//   if (!responseData.length) {
//     return { header: { reportName: "Trainings Report" }, data: [], message: "No data found for the given criteria." };
//   }
  
//   return { headerInfo: headerInfo, headerLabels: headerLabels, data: responseData };
// };




const getConsolidatedReportData = async (criteria) => {
  const {
    selectedYearFrom,
    selectedYearTo,
    selectedRoles,
    selectedGenderSpecific,
    selectedReportHeader,
  } = criteria;

  // Validation: ensure at least one role is selected
  if (!selectedRoles.length) {
    return { 
      header: { reportName: "Consolidated Report" }, 
      data: [], 
      message: "No role has been selected." 
    };
  }

  // Validate that the year range is correct
  if (parseInt(selectedYearFrom, 10) > parseInt(selectedYearTo, 10)) {
    return { 
      header: { reportName: "Consolidated Report" }, 
      data: [], 
      message: "Invalid year range selection. Please select year range correctly." 
    };
  }

  // Define header info and labels for the report
  const headerInfo = {
    reportHeader: selectedReportHeader,
    reportName: "Consolidated Report",
    yearFrom: selectedYearFrom,
    yearTo: selectedYearTo,
    selectedRoles: `${selectedRoles.length} roles selected`,
    genderSpecific: selectedGenderSpecific ? "Yes" : "No",
  };

  const headerLabels = {
    yearFrom: "Year From",
    yearTo: "Year To",
    selectedRoles: "Roles",
    genderSpecific: "Gender-specific",
  };

  // Convert selectedRoles (ids as strings) to ObjectId
  const roleObjectIds = selectedRoles.map((id) =>
    mongoose.Types.ObjectId.createFromHexString(id)
  );

  // Build the aggregation pipeline with necessary $lookup stages
  const pipeline = [
    // Join with schedules collection to get schedule details
    {
      $lookup: {
        from: "schedules",
        localField: "schedule_id",
        foreignField: "_id",
        as: "schedule"
      }
    },
    { $unwind: "$schedule" },
    { $unwind: "$requests" },
    { $unwind: "$requests.trainees" },
    // Lookup trainee details to fetch gender info
    {
      $lookup: {
        from: "trainees",
        localField: "requests.trainees.trainee_id",
        foreignField: "_id",
        as: "trainee"
      }
    },
    { $unwind: { path: "$trainee", preserveNullAndEmptyArrays: true } },
    // Match only trainee records with status "Completed"
    { $match: { "requests.trainees.status": "Completed" } },
    // Filter based on the role from schedule
    { $match: { "schedule.role_id": { $in: roleObjectIds } } },
    // Date range filtering using schedule dates
    {
      $match: {
        $or: [
          {
            $expr: {
              $let: {
                vars: { 
                  startDate: { $ifNull: ["$schedule.start_date_ec", "0000"] }
                },
                in: {
                  $and: [
                    {
                      $gte: [
                        {
                          $convert: {
                            input: {
                              $substrCP: [
                                "$$startDate",
                                { $max: [ { $subtract: [ { $strLenCP: "$$startDate" }, 4 ] }, 0 ] },
                                4
                              ]
                            },
                            to: "int",
                            onError: 0,
                            onNull: 0
                          }
                        },
                        parseInt(selectedYearFrom, 10)
                      ]
                    },
                    {
                      $lte: [
                        {
                          $convert: {
                            input: {
                              $substrCP: [
                                "$$startDate",
                                { $max: [ { $subtract: [ { $strLenCP: "$$startDate" }, 4 ] }, 0 ] },
                                4
                              ]
                            },
                            to: "int",
                            onError: 0,
                            onNull: 0
                          }
                        },
                        parseInt(selectedYearTo, 10)
                      ]
                    }
                  ]
                }
              }
            }
          },
          {
            $expr: {
              $let: {
                vars: { 
                  endDate: { $ifNull: ["$schedule.end_date_ec", "0000"] }
                },
                in: {
                  $and: [
                    {
                      $gte: [
                        {
                          $convert: {
                            input: {
                              $substrCP: [
                                "$$endDate",
                                { $max: [ { $subtract: [ { $strLenCP: "$$endDate" }, 4 ] }, 0 ] },
                                4
                              ]
                            },
                            to: "int",
                            onError: 0,
                            onNull: 0
                          }
                        },
                        parseInt(selectedYearFrom, 10)
                      ]
                    },
                    {
                      $lte: [
                        {
                          $convert: {
                            input: {
                              $substrCP: [
                                "$$endDate",
                                { $max: [ { $subtract: [ { $strLenCP: "$$endDate" }, 4 ] }, 0 ] },
                                4
                              ]
                            },
                            to: "int",
                            onError: 0,
                            onNull: 0
                          }
                        },
                        parseInt(selectedYearTo, 10)
                      ]
                    }
                  ]
                }
              }
            }
          }
        ]
      }
    },
    // Add fiscalYear using schedule dates
    {
      $addFields: {
        fiscalYear: {
          $toInt: {
            $substrCP: [
              { $ifNull: ["$schedule.start_date_ec", "$schedule.end_date_ec"] },
              {
                $subtract: [
                  { $strLenCP: { $ifNull: ["$schedule.start_date_ec", "$schedule.end_date_ec"] } },
                  4
                ]
              },
              4
            ]
          }
        }
      }
    }
  ];

  // Add $group stage after $match and $unwind steps
  if (selectedGenderSpecific) {
    pipeline.push({
      $group: {
        _id: { fiscalYear: "$fiscalYear", role: "$schedule.role_id" },
        maleCount: { $sum: { $cond: [ { $eq: ["$trainee.gender.en", "Male"] }, 1, 0 ] } },
        femaleCount: { $sum: { $cond: [ { $eq: ["$trainee.gender.en", "Female"] }, 1, 0 ] } },
        totalCount: { $sum: 1 }
      }
    });
  } else {
    pipeline.push({
      $group: {
        _id: { fiscalYear: "$fiscalYear", role: "$schedule.role_id" },
        totalCount: { $sum: 1 }
      }
    });
  }

  // Execute the aggregation pipeline
  const aggregationResults = await Enrollment.aggregate(pipeline).exec();

  // Build an array of years (as numbers) in descending order (most recent first)
  const startYr = parseInt(selectedYearFrom, 10);
  const endYr = parseInt(selectedYearTo, 10);
  const years = [];
  for (let y = endYr; y >= startYr; y--) {
    years.push(y);
  }

  // Initialize report data rows for each fiscal year.
  let reportData = years.map((year) => {
    let row = { fiscalYear: year };
    selectedRoles.forEach((roleId) => {
      row[roleId] = selectedGenderSpecific 
        ? { male: 0, female: 0, total: 0 }
        : 0;
    });
    row["allRoles"] = selectedGenderSpecific 
      ? { male: 0, female: 0, total: 0 }
      : 0;
    return row;
  });

  // Create a map for quick lookup by fiscalYear
  const reportDataMap = {};
  reportData.forEach((row) => {
    reportDataMap[row.fiscalYear] = row;
  });

  // Prepare a totals row (for the final row)
  let totalsRow = selectedGenderSpecific 
    ? { fiscalYear: "Total", allRoles: { male: 0, female: 0, total: 0 } }
    : { fiscalYear: "Total", allRoles: 0 };
  selectedRoles.forEach((roleId) => {
    totalsRow[roleId] = selectedGenderSpecific 
      ? { male: 0, female: 0, total: 0 }
      : 0;
  });

  // Process aggregation results to populate reportData and update overall totals.
  aggregationResults.forEach((item) => {
    const fy = item._id.fiscalYear;
    const roleId = item._id.role.toString(); // Ensure role is a string key
    if (reportDataMap[fy]) {
      if (selectedGenderSpecific) {
        reportDataMap[fy][roleId] = {
          male: item.maleCount,
          female: item.femaleCount,
          total: item.totalCount,
        };
        reportDataMap[fy]["allRoles"].male += item.maleCount;
        reportDataMap[fy]["allRoles"].female += item.femaleCount;
        reportDataMap[fy]["allRoles"].total += item.totalCount;
      } else {
        reportDataMap[fy][roleId] = item.totalCount;
        reportDataMap[fy]["allRoles"] += item.totalCount;
      }
    }
    // Update overall totals
    if (selectedGenderSpecific) {
      totalsRow[roleId].male += item.maleCount;
      totalsRow[roleId].female += item.femaleCount;
      totalsRow[roleId].total += item.totalCount;
      totalsRow["allRoles"].male += item.maleCount;
      totalsRow["allRoles"].female += item.femaleCount;
      totalsRow["allRoles"].total += item.totalCount;
    } else {
      totalsRow[roleId] += item.totalCount;
      totalsRow["allRoles"] += item.totalCount;
    }
  });
  
  // Append the totals row to the report data array
  reportData.push(totalsRow);

  console.log("Report Data:");
  console.log(JSON.stringify(reportData, null, 2));

  if (!reportData.length) {
    return { 
      header: { reportName: "Consolidated Report" }, 
      data: [], 
      message: "No data found for the given criteria." 
    };
  }

  // Fetch roles data with the human-friendly name (role_name.en) for header display
  const rolesData = await Role.find({ _id: { $in: roleObjectIds } }, "_id role_name.en").lean();
  const rolesFormatted = rolesData.map((role) => ({
    _id: role._id.toString(),
    name: role.role_name.en,
  }));

  return { 
    headerInfo: headerInfo, 
    headerLabels: headerLabels, 
    data: reportData,
    roles: rolesFormatted
  };
};


const getDetailedConsolidatedReportData = async (criteria) => {
  const {
    selectedYear,            // a single fiscal year (e.g. "2023")
    selectedOrgs,            // array of organization IDs (strings)
    selectedRoles,           // array of role IDs (strings)
    selectedGenderSpecific,  // boolean flag
    selectedExcludeZeroData,
    selectedReportHeader,
  } = criteria;

  // Validation: ensure at least one role is selected
  if (!selectedRoles.length) {
    return { 
      header: { reportName: "Detailed Consolidated Report" }, 
      data: [], 
      message: "No role has been selected." 
    };
  }

  // Convert selectedYear to number
  const numericYear = parseInt(selectedYear, 10);

  // Prepare header info & labels
  const headerInfo = {
    reportHeader: selectedReportHeader,
    reportName: "Detailed Consolidated Report",
    fiscalYear: numericYear,
    selectedOrgs: `${selectedOrgs.length} organizations selected`,
    selectedRoles: `${selectedRoles.length} roles selected`,
    genderSpecific: selectedGenderSpecific ? "Yes" : "No",
    excludeZeroData: selectedExcludeZeroData ? "Yes" : "No",
  };

  const headerLabels = {
    fiscalYear: "Fiscal Year",
    selectedOrgs: "Organizations",
    selectedRoles: "Roles",
    genderSpecific: "Gender-specific",
    excludeZeroData: "Exclude zero-valued data",
  };

  // Convert selectedRoles and selectedOrgs to ObjectId arrays
  const roleObjectIds = selectedRoles.map((id) =>
    mongoose.Types.ObjectId.createFromHexString(id)
  );
  const orgObjectIds = selectedOrgs.map((id) =>
    mongoose.Types.ObjectId.createFromHexString(id)
  );

  // Build the aggregation pipeline up to the grouping stage.
  const pipeline = [
    // Lookup schedule details
    {
      $lookup: {
        from: "schedules",
        localField: "schedule_id",
        foreignField: "_id",
        as: "schedule"
      }
    },
    { $unwind: "$schedule" },
    // Unwind requests and trainees
    { $unwind: "$requests" },
    { $unwind: "$requests.trainees" },
    // Lookup trainee details to fetch gender info
    {
      $lookup: {
        from: "trainees",
        localField: "requests.trainees.trainee_id",
        foreignField: "_id",
        as: "trainee"
      }
    },
    { $unwind: { path: "$trainee", preserveNullAndEmptyArrays: true } },
    // Only consider enrollments with status "Completed"
    { $match: { "requests.trainees.status": "Completed" } },
    // Filter by role from schedule
    { $match: { "schedule.role_id": { $in: roleObjectIds } } },
    // Lookup request details to obtain organization info
    {
      $lookup: {
        from: "requests",
        localField: "requests.request_id",
        foreignField: "_id",
        as: "requestDetail"
      }
    },
    { $unwind: { path: "$requestDetail", preserveNullAndEmptyArrays: true } },
    // Filter by organization using requestDetail.org_id
    { $match: { "requestDetail.org_id": { $in: orgObjectIds } } },
    // Filter by fiscal year using schedule.end_date_ec (last 4 characters)
    {
      $match: {
        $expr: {
          $or: [
            {
              $and: [
                {
                  $eq: [
                    { $toInt: { $substrCP: [ "$schedule.end_date_ec", 6, 4 ] } },
                    { $subtract: [ numericYear, 1 ] }
                  ]
                },
                {
                  $gte: [
                    { $toInt: { $substrCP: [ "$schedule.end_date_ec", 3, 2 ] } },
                    11
                  ]
                }
              ]
            },
            {
              $and: [
                {
                  $eq: [
                    { $toInt: { $substrCP: [ "$schedule.end_date_ec", 6, 4 ] } },
                    numericYear
                  ]
                },
                {
                  $lte: [
                    { $toInt: { $substrCP: [ "$schedule.end_date_ec", 3, 2 ] } },
                    10
                  ]
                }
              ]
            }
          ]
        }
      }
    },
    // Lookup organization details using requestDetail.org_id
    {
      $lookup: {
        from: "organizations",
        localField: "requestDetail.org_id",
        foreignField: "_id",
        as: "org"
      }
    },
    { $unwind: { path: "$org", preserveNullAndEmptyArrays: true } },
    // Optionally, lookup role details (if needed later)
    {
      $lookup: {
        from: "roles",
        localField: "schedule.role_id",
        foreignField: "_id",
        as: "roleData"
      }
    },
    { $unwind: { path: "$roleData", preserveNullAndEmptyArrays: true } },
    // Project necessary fields for grouping
    {
      $project: {
        orgId: "$org._id",
        orgName: "$org.org_name_en",
        roleId: "$schedule.role_id",
        gender: "$trainee.gender.en"
      }
    },
    // Group by organization and role
    selectedGenderSpecific
      ? {
          $group: {
            _id: { orgId: "$orgId", role: "$roleId" },
            orgName: { $first: "$orgName" },
            maleCount: { $sum: { $cond: [ { $eq: ["$gender", "Male"] }, 1, 0 ] } },
            femaleCount: { $sum: { $cond: [ { $eq: ["$gender", "Female"] }, 1, 0 ] } },
            totalCount: { $sum: 1 }
          }
        }
      : {
          $group: {
            _id: { orgId: "$orgId", role: "$roleId" },
            orgName: { $first: "$orgName" },
            totalCount: { $sum: 1 }
          }
        }
  ];

  // Execute the aggregation pipeline to get grouped results per org & role
  const groupedResults = await Enrollment.aggregate(pipeline).exec();

  // Build a pivot map: for each organization id (as string), accumulate role-specific counts.
  // The structure will be:
  // { [orgId]: { organization: <name>, [roleId]: { male, female, total } or total, allRoles: { ... } } }
  const orgPivot = {};

  // Process each grouped result
  groupedResults.forEach(item => {
    const orgIdStr = item._id.orgId.toString();
    if (!orgPivot[orgIdStr]) {
      orgPivot[orgIdStr] = { organization: item.orgName, allRoles: selectedGenderSpecific ? { male: 0, female: 0, total: 0 } : { total: 0 } };
    }
    const roleIdStr = item._id.role.toString();
    if (selectedGenderSpecific) {
      orgPivot[orgIdStr][roleIdStr] = {
        male: item.maleCount,
        female: item.femaleCount,
        total: item.totalCount
      };
      orgPivot[orgIdStr].allRoles.male += item.maleCount;
      orgPivot[orgIdStr].allRoles.female += item.femaleCount;
      orgPivot[orgIdStr].allRoles.total += item.totalCount;
    } else {
      orgPivot[orgIdStr][roleIdStr] = item.totalCount;
      orgPivot[orgIdStr].allRoles.total += item.totalCount;
    }
  });

  // To ensure every organization from criteria is included (even if with zero counts), fetch organization names.
  const orgDocs = await Organization.find({ _id: { $in: orgObjectIds } }, "org_name_en").lean();
  const orgMap = {};
  orgDocs.forEach(doc => {
    orgMap[doc._id.toString()] = doc.org_name_en;
  });

  // Build reportData array in the order of selectedOrgs.
  let reportData = [];
  selectedOrgs.forEach(orgIdStr => {
    const pivot = orgPivot[orgIdStr] || {};
    // Use the name from pivot if exists; otherwise from orgMap.
    const orgName = pivot.organization || orgMap[orgIdStr] || "Unknown";
    let row;
    if (selectedGenderSpecific) {
      row = { organization: orgName, allRoles: { male: 0, female: 0, total: 0 } };
    } else {
      row = { organization: orgName, allRoles: 0 };
    }
    // For each role, attach the count (or object) or default to 0.
    selectedRoles.forEach(roleId => {
      const roleKey = roleId; // roleId is a string
      if (selectedGenderSpecific) {
        row[roleKey] = pivot[roleKey] || { male: 0, female: 0, total: 0 };
        row.allRoles.male += row[roleKey].male;
        row.allRoles.female += row[roleKey].female;
        row.allRoles.total += row[roleKey].total;
      } else {
        row[roleKey] = pivot[roleKey] != null ? pivot[roleKey] : 0;
        row.allRoles += row[roleKey];
      }
    });
    reportData.push(row);
  });

  // Compute overall totals row from reportData rows.
  let totalsRow;
  if (selectedGenderSpecific) {
    totalsRow = { organization: "Total", allRoles: { male: 0, female: 0, total: 0 } };
    selectedRoles.forEach(roleId => {
      totalsRow[roleId] = { male: 0, female: 0, total: 0 };
    });
    reportData.forEach(row => {
      selectedRoles.forEach(roleId => {
        if (row[roleId]) {
          totalsRow[roleId].male += row[roleId].male;
          totalsRow[roleId].female += row[roleId].female;
          totalsRow[roleId].total += row[roleId].total;
        }
      });
      totalsRow.allRoles.male += row.allRoles.male;
      totalsRow.allRoles.female += row.allRoles.female;
      totalsRow.allRoles.total += row.allRoles.total;
    });
  } else {
    totalsRow = { organization: "Total", allRoles: 0 };
    selectedRoles.forEach(roleId => {
      totalsRow[roleId] = 0;
    });
    reportData.forEach(row => {
      selectedRoles.forEach(roleId => {
        totalsRow[roleId] += row[roleId] || 0;
      });
      totalsRow.allRoles += row.allRoles;
    });
  }
  reportData.push(totalsRow);

  // Fetch roles data (for header display)
  let rolesData = await Role.find({ _id: { $in: roleObjectIds } }, "_id role_name.en").lean();
  let rolesFormatted = rolesData.map(role => ({
    _id: role._id.toString(),
    name: role.role_name.en,
  }));

  // If selectedExcludeZeroData is true, filter out rows and columns with zero values.
  if (selectedExcludeZeroData) {
    // 1. Filter out rows (organizations) whose overall total is 0.
    const nonTotalRows = reportData.slice(0, -1); // exclude current totals row
    const filteredRows = nonTotalRows.filter(row => {
      if (selectedGenderSpecific) {
        return row.allRoles.total > 0;
      } else {
        return row.allRoles > 0;
      }
    });
  
    // 2. Recompute a new totals row from filteredRows.
    let newTotalsRow;
    if (selectedGenderSpecific) {
      newTotalsRow = { organization: "Total", allRoles: { male: 0, female: 0, total: 0 } };
      selectedRoles.forEach(roleId => {
        newTotalsRow[roleId] = { male: 0, female: 0, total: 0 };
      });
      filteredRows.forEach(row => {
        selectedRoles.forEach(roleId => {
          if (row[roleId]) {
            newTotalsRow[roleId].male += row[roleId].male;
            newTotalsRow[roleId].female += row[roleId].female;
            newTotalsRow[roleId].total += row[roleId].total;
          }
        });
        newTotalsRow.allRoles.male += row.allRoles.male;
        newTotalsRow.allRoles.female += row.allRoles.female;
        newTotalsRow.allRoles.total += row.allRoles.total;
      });
    } else {
      newTotalsRow = { organization: "Total", allRoles: 0 };
      selectedRoles.forEach(roleId => {
        newTotalsRow[roleId] = 0;
      });
      filteredRows.forEach(row => {
        selectedRoles.forEach(roleId => {
          newTotalsRow[roleId] += row[roleId] || 0;
        });
        newTotalsRow.allRoles += row.allRoles;
      });
    }
  
    // Replace reportData with filtered rows plus the new totals row.
    reportData = [...filteredRows, newTotalsRow];

    // 3. Remove columns (roles) where the new totals row shows 0.
    const rolesToKeep = selectedRoles.filter(roleId => {
      if (selectedGenderSpecific) {
        return newTotalsRow[roleId].total > 0;
      } else {
        return newTotalsRow[roleId] > 0;
      }
    });

    rolesFormatted = rolesFormatted.filter(role => rolesToKeep.includes(role._id));

    // For every row in reportData, remove role keys not in rolesToKeep.
    reportData = reportData.map(row => {
      const newRow = { organization: row.organization };
      if (selectedGenderSpecific) {
        newRow.allRoles = { ...row.allRoles };
        rolesToKeep.forEach(roleId => {
          newRow[roleId] = row[roleId] || { male: 0, female: 0, total: 0 };
        });
      } else {
        newRow.allRoles = row.allRoles;
        rolesToKeep.forEach(roleId => {
          newRow[roleId] = row[roleId] != null ? row[roleId] : 0;
        });
      }
      return newRow;
    });
  }

  if (!reportData.length) {
    return { 
      header: { reportName: "Detailed Consolidated Report" }, 
      data: [], 
      message: "No data found for the given criteria." 
    };
  }

  return { 
    headerInfo: headerInfo, 
    headerLabels: headerLabels, 
    data: reportData,
    roles: rolesFormatted
  };
};






module.exports = { 
    getAllOrganizations, 
    getAllRoles,
    getUniqueYears,
    getUpcomingSchedules,
    getTrainingsReportData,
    getConsolidatedReportData,
    getDetailedConsolidatedReportData,
};
