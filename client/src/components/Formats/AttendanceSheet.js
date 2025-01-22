// import React, { useState, useEffect } from "react";
// import axios from "axios";

// import { Spinner, Alert } from "react-bootstrap";

// const AttendanceSheet = ({ scheduleId }) => {
//   const [attendanceData, setAttendanceData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAttendanceData = async () => {
//       setLoading(true);
//       setError(null);

//       try {
//         const response = await axios.get(
//           `/api/enrollments/attendance/${scheduleId}` // Adjust API endpoint
//         );
//         setAttendanceData(response.data);
//       } catch (err) {
//         setError("Failed to load attendance data. Please try again.");
//         console.error("Error fetching attendance data:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (scheduleId) {
//       fetchAttendanceData();
//     }
//   }, [scheduleId]);

//   if (loading) {
//     return (
//       <div className="text-center my-4">
//         <Spinner animation="border" variant="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <Alert variant="danger" className="text-center">
//         {error}
//       </Alert>
//     );
//   }

//   if (!attendanceData) {
//     return (
//       <Alert variant="info" className="text-center">
//         No attendance data available.
//       </Alert>
//     );
//   }

//   // Destructure the necessary details from the fetched attendanceData
//   const { scheduleDetails, attendanceSheet } = attendanceData;
//   const { moduleName, trainingDate, room } = scheduleDetails;

//   return (
//     <div className="attendance-sheet">
//       {/* Header Section */}
//       <h1>{`Ifmis Attendance Sheet for Trainers`}</h1>
//       <div>
//         <strong>Module:</strong> {moduleName}
//       </div>
//       <div>
//         <strong>Training Date:</strong>{" "}
//         {new Date(trainingDate).toLocaleDateString()}
//       </div>
//       <div>
//         <strong>Training Room:</strong> {room}
//       </div>

//       {/* Attendance Table */}
//       <table className="table table-bordered mt-4">
//         <thead>
//           <tr>
//             <th>No.</th>
//             <th>Full Name</th>
//             <th>Organization</th>
//             <th colSpan="2">Monday</th>
//             <th colSpan="2">Tuesday</th>
//             <th colSpan="2">Wednesday</th>
//             <th colSpan="2">Thursday</th>
//             <th colSpan="2">Friday</th>
//           </tr>
//           <tr>
//             <th></th>
//             <th></th>
//             <th></th>
//             <th>Morning</th>
//             <th>Afternoon</th>
//             <th>Morning</th>
//             <th>Afternoon</th>
//             <th>Morning</th>
//             <th>Afternoon</th>
//             <th>Morning</th>
//             <th>Afternoon</th>
//             <th>Morning</th>
//             <th>Afternoon</th>
//           </tr>
//         </thead>
//         <tbody>
//           {attendanceSheet.map((trainee, index) => (
//             <tr key={trainee.traineeId}>
//               <td>{index + 1}</td>
//               <td>{trainee.fullName}</td>
//               <td>{trainee.organization}</td>
//               {/* Loop over each day's attendance */}
//               {trainee.attendanceData.map((attendance, idx) => (
//                 <React.Fragment key={idx}>
//                   <td>{attendance.morning ? "✔️" : ""}</td>
//                   <td>{attendance.afternoon ? "✔️" : ""}</td>
//                 </React.Fragment>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Footer Section */}
//       <div className="footer mt-4">
//         <div>
//           <strong>Approved by:</strong> ________________
//         </div>
//         <div>
//           <strong>Responsibility:</strong> Training Team Leader
//         </div>
//         <div>
//           <strong>Signature:</strong> ________________
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AttendanceSheet;

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Spinner, Alert, Button, Table } from "react-bootstrap";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  Document,
  Packer,
  Paragraph,
  Table as DocTable,
  TableCell,
  TableRow,
  WidthType,
} from "docx";
import { useReactToPrint } from "react-to-print";

const AttendanceSheet = ({ scheduleId, scheduleDetails }) => {
  const [attendanceData, setAttendanceData] = useState(null);
  const [organizationMap, setOrganizationMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const printRef = useRef();

  const { moduleName, trainingDate, room } = scheduleDetails || {};

  // Fetch organization details
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const response = await axios.get("/api/organizations");
        const organizations = response.data;
        const map = organizations.reduce((acc, org) => {
          acc[org._id] = org.name; // Use _id for mapping
          return acc;
        }, {});
        setOrganizationMap(map);
      } catch (err) {
        console.error("Error fetching organizations:", err);
      }
    };

    fetchOrganizations();
  }, []);

  // Fetch attendance data
  useEffect(() => {
    const fetchAttendanceData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `/api/enrollments/attendance/${scheduleId}`
        );
        setAttendanceData(response.data);
      } catch (err) {
        setError("Failed to load attendance data. Please try again.");
        console.error("Error fetching attendance data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (scheduleId) {
      fetchAttendanceData();
    }
  }, [scheduleId]);

  const exportToExcel = () => {
    if (!attendanceData) return;

    const { attendanceSheet } = attendanceData;
    const data = attendanceSheet.map((trainee, index) => ({
      "No.": index + 1,
      "Full Name": trainee.fullName,
      Organization:
        organizationMap[trainee.organization] || "Unknown Organization",
      ...Object.fromEntries(
        trainee.attendanceData.flatMap((day, i) => [
          [`Day ${i + 1} Morning`, day.morning ? "✔️" : ""],
          [`Day ${i + 1} Afternoon`, day.afternoon ? "✔️" : ""],
        ])
      ),
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");
    XLSX.writeFile(workbook, `Attendance_${moduleName}.xlsx`);
  };

  const exportToWord = async () => {
    if (!attendanceData) return;

    const { attendanceSheet } = attendanceData;

    const rows = attendanceSheet.map((trainee, index) => {
      const cells = [
        new TableCell({
          children: [new Paragraph(String(index + 1))],
          width: { size: 5, type: WidthType.PERCENTAGE },
        }),
        new TableCell({
          children: [new Paragraph(trainee.fullName)],
          width: { size: 30, type: WidthType.PERCENTAGE },
        }),
        new TableCell({
          children: [
            new Paragraph(
              organizationMap[trainee.organization] || "Unknown Organization"
            ),
          ],
          width: { size: 30, type: WidthType.PERCENTAGE },
        }),
        ...trainee.attendanceData.flatMap((day) => [
          new TableCell({ children: [new Paragraph(day.morning ? "✔️" : "")] }),
          new TableCell({
            children: [new Paragraph(day.afternoon ? "✔️" : "")],
          }),
        ]),
      ];
      return new TableRow({ children: cells });
    });

    const table = new DocTable({
      rows: [
        new TableRow({
          children: [
            new TableCell({ children: [new Paragraph("No.")] }),
            new TableCell({ children: [new Paragraph("Full Name")] }),
            new TableCell({ children: [new Paragraph("Organization")] }),
            ...Array.from({ length: 5 }).flatMap((_, i) => [
              new TableCell({
                children: [new Paragraph(`Day ${i + 1} Morning`)],
              }),
              new TableCell({
                children: [new Paragraph(`Day ${i + 1} Afternoon`)],
              }),
            ]),
          ],
        }),
        ...rows,
      ],
    });

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph(`Attendance Sheet for ${moduleName}`),
            new Paragraph(
              `Date: ${new Date(trainingDate).toLocaleDateString()}`
            ),
            table,
          ],
        },
      ],
    });

    const buffer = await Packer.toBlob(doc);
    saveAs(buffer, `Attendance_${moduleName}.docx`);
  };

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  if (loading) {
    return (
      <div className="text-center my-4">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="text-center">
        {error}
      </Alert>
    );
  }

  if (!attendanceData) {
    return (
      <Alert variant="info" className="text-center">
        No attendance data available.
      </Alert>
    );
  }

  const { attendanceSheet } = attendanceData;

  return (
    <div className="attendance-sheet">
      <div className="mb-3 d-flex justify-content-end">
        <Button variant="success" className="me-2" onClick={exportToExcel}>
          Export to Excel
        </Button>
        <Button variant="primary" className="me-2" onClick={exportToWord}>
          Export to Word
        </Button>
        <Button variant="secondary" onClick={handlePrint}>
          Print
        </Button>
      </div>
      <div ref={printRef}>
        <h1>Ifmis Attendance Sheet</h1>
        <div>
          <strong>Module:</strong> {moduleName}
        </div>
        <div>
          <strong>Training Date:</strong> {trainingDate}
        </div>
        <div>
          <strong>Training Room:</strong> {room}
        </div>
        <Table striped bordered hover className="mt-4">
          <thead>
            <tr>
              <th>No.</th>
              <th>Full Name</th>
              <th>Organization</th>
              <th colSpan="2">Monday</th>
              <th colSpan="2">Tuesday</th>
              <th colSpan="2">Wednesday</th>
              <th colSpan="2">Thursday</th>
              <th colSpan="2">Friday</th>
            </tr>
          </thead>
          <tbody>
            {attendanceSheet.map((trainee, index) => (
              <tr key={trainee.traineeId}>
                <td>{index + 1}</td>
                <td>{trainee.fullName}</td>
                <td>
                  {organizationMap[trainee.organization] ||
                    trainee.organization}
                </td>
                {trainee.attendanceData.map((attendance, idx) => (
                  <React.Fragment key={idx}>
                    <td>{attendance.morning ? "✔️" : ""}</td>
                    <td>{attendance.afternoon ? "✔️" : ""}</td>
                  </React.Fragment>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
          {/* Footer Section */}
       <div className="footer mt-4">
         <div>
           <strong>Approved by:</strong> ________________
         </div>
         <div>
           <strong>Responsibility:</strong> Training Team Leader
         </div>
         <div>
           <strong>Signature:</strong> ________________
         </div>
      </div>
     </div>
      </div>
   
  );
};

export default AttendanceSheet;
