import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Spinner, Alert, Button, Table, Row, Col } from "react-bootstrap";
import * as XLSX from "xlsx";
import { useReactToPrint } from "react-to-print";
import htmlDocx from "html-docx-js/dist/html-docx";
import { saveAs } from "file-saver";

const AttendanceSheet = ({ scheduleId, scheduleDetails }) => {
  const [attendanceData, setAttendanceData] = useState(null);
  const [organizationMap, setOrganizationMap] = useState({});
  const [trainingLocation, setTrainingLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const printRef = useRef();

  const { title, startDate, endDate, roleName, trainerName, room } =
    scheduleDetails || {};

  // Fetch organizations and create a mapping
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const { data: organizations } = await axios.get("/api/organizations");
        const map = organizations.reduce((acc, org) => {
          acc[org._id] = org.org_name_eng;
          return acc;
        }, {});
        setOrganizationMap(map);
      } catch (err) {
        console.error("Error fetching organizations:", err);
      }
    };
    fetchOrganizations();
  }, []);

  // Fetch attendance data for the given schedule
  useEffect(() => {
    const fetchAttendanceData = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(
          `/api/enrollments/attendance/${scheduleId}`
        );
        setAttendanceData(data);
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

  // Fetch training center information to determine the training location
  useEffect(() => {
    const fetchTrainingCenters = async () => {
      try {
        const { data: trainingCenters } = await axios.get(
          "/api/trainingCenters"
        );
        let rooms = [];
        trainingCenters.forEach((center) => {
          center.buildings.forEach((building) => {
            building.floors.forEach((floor) => {
              floor.rooms.forEach((roomItem) => {
                rooms.push({
                  _id: roomItem._id,
                  locationName: center.locationName,
                  buildingName: building.buildingName,
                  floorNumber: floor.floorNumber,
                  roomNumber: roomItem.roomNumber,
                });
              });
            });
          });
        });
        if (room) {
          const foundRoom = rooms.find(
            (r) => r._id.toString() === room.toString()
          );
          if (foundRoom) {
            setTrainingLocation(
              `${foundRoom.locationName} - ${foundRoom.buildingName} - Floor ${foundRoom.floorNumber} - Room ${foundRoom.roomNumber}`
            );
          } else {
            setTrainingLocation("");
          }
        }
      } catch (err) {
        console.error("Error fetching training centers:", err);
      }
    };
    if (room) {
      fetchTrainingCenters();
    }
  }, [room]);

  // Export attendance data to Excel

  // Build custom HTML content for DOC export
  const generateDocHTML = () => {
    // Title block (centered)
    const titleBlock = `
      <div style="text-align: center;">
        <h5 style="margin: 0;"><strong>MoF-Ibex/Ifmis Project Office</strong></h5>
        <h5 style="margin: 0;"><strong>Ifmis Attendance Sheet for Trainees</strong></h5>
      </div>
    `;
    // Parameters section in two columns using a table
    const paramsBlock = `
      <table style="width:100%; margin-top: 20px; font-size: 8pt; font-family: Calibri, sans-serif;">
        <tr>
          <td style="width:50%; vertical-align: top;">
            <p style="margin: 0;"><strong>Module:</strong> ${roleName || ""}</p>
            <p style="margin: 0;"><strong>Training Date:</strong> ${
              startDate && endDate
                ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                    endDate
                  ).toLocaleDateString()}`
                : ""
            }</p>
          </td>
          <td style="width:50%; vertical-align: top;">
            <p style="margin: 0;"><strong>Training location:</strong> ${
              trainingLocation || "N/A"
            }</p>
            <p style="margin: 0;"><strong>Trainer:</strong> ${trainerName}</p>
          </td>
        </tr>
      </table>
    `;
    // Table header and rows with borders
    const tableHeader = `
      <table style="border-collapse: collapse; width: 100%; margin-top: 10px; font-size: 8pt; font-family: Calibri, sans-serif;">
        <thead>
          <tr>
            <th style="border: 1px solid black; padding: 2px;">No.</th>
            <th style="border: 1px solid black; padding: 2px;">Full Name</th>
            <th style="border: 1px solid black; padding: 2px;">Organization</th>
            <th style="border: 1px solid black; padding: 2px;" colspan="2">Monday</th>
            <th style="border: 1px solid black; padding: 2px;" colspan="2">Tuesday</th>
            <th style="border: 1px solid black; padding: 2px;" colspan="2">Wednesday</th>
            <th style="border: 1px solid black; padding: 2px;" colspan="2">Thursday</th>
            <th style="border: 1px solid black; padding: 2px;" colspan="2">Friday</th>
            <th style="border: 1px solid black; padding: 2px;">Remark</th>
          </tr>
        </thead>
        <tbody>
    `;
    let tableRows = "";
    const { attendanceSheet } = attendanceData;
    attendanceSheet.forEach((trainee, index) => {
      let row = `<tr>
        <td style="border: 1px solid black; padding: 4px;">${index + 1}</td>
        <td style="border: 1px solid black; padding: 4px;">${
          trainee.fullName
        }</td>
        <td style="border: 1px solid black; padding: 4px;">${
          organizationMap[trainee.organization] || trainee.organization
        }</td>
      `;
      trainee.attendanceData.forEach((attendance) => {
        row += `<td style="border: 1px solid black; padding: 4px; text-align: center;">${
          attendance.morning ? "✓" : ""
        }</td>`;
        row += `<td style="border: 1px solid black; padding: 4px; text-align: center;">${
          attendance.afternoon ? "✓" : ""
        }</td>`;
      });
      row += `<td style="border: 1px solid black; padding: 4px;"></td>`;
      row += `</tr>`;
      tableRows += row;
    });
    const tableFooter = `</tbody></table>`;
    // Signature section with dashed horizontal rules using <hr>
    const signatureSection = `
      <table style="width:100%; margin-top: 40px; font-size: 11pt; font-family: Calibri, sans-serif;">
        <tr>
          <td style="width:50%; text-align: left;">
            <strong>Prepared by:_____________________________</strong>
    
          <td style="width:50%; text-align: right;">
            <strong>Approved by:_____________________________</strong>
          </td>
         
        </tr>
       
      </table>
    `;
    // Combine everything into one HTML string
    return `
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Attendance_${title}</title>
        </head>
        <body style="font-size: 11pt; font-family: Calibri, sans-serif;">
          ${titleBlock}
          ${paramsBlock}
          ${tableHeader}
          ${tableRows}
          ${tableFooter}
          ${signatureSection}
        </body>
      </html>
    `;
  };

  // Export the attendance sheet to a DOC file using the custom HTML
  const exportToDoc = () => {
    const html = generateDocHTML();
    const converted = htmlDocx.asBlob(html);
    saveAs(converted, `Attendance_${title}.docx`);
  };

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

  return (
    <div className="attendance-sheet">
      <div className="mb-3 d-flex justify-content-end">
        <Button variant="info" className="me-2" onClick={exportToDoc}>
          Export to DOC
        </Button>
      </div>

      <div ref={printRef}>
        <div className="text-center">
          <h5>
            <strong>MoF-Ibex/Ifmis Project Office</strong>
          </h5>
          <h5>
            <strong> Attendance Sheet for Trainees</strong>
          </h5>
        </div>

        <Row className="mt-3">
          <Col md={6}>
            <div>
              <strong>Module:</strong> {roleName || ""}
            </div>
            <div>
              <strong>Training Date:</strong>{" "}
              {startDate && endDate
                ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                    endDate
                  ).toLocaleDateString()}`
                : ""}
            </div>
          </Col>
          <Col md={6}>
            <div>
              <strong>Training location:</strong> {trainingLocation || "N/A"}
            </div>
            <div>
              <strong>Trainer:</strong> {trainerName}
            </div>
          </Col>
        </Row>

        <Table striped bordered hover className="mt-4 text-center">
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
              <th>Remark</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.attendanceSheet.map((trainee, index) => (
              <tr key={trainee.traineeId}>
                <td>{index + 1}</td>
                <td>{trainee.fullName}</td>
                <td>
                  {organizationMap[trainee.organization] ||
                    trainee.organization}
                </td>
                {trainee.attendanceData.map((attendance, idx) => (
                  <React.Fragment key={idx}>
                    <td>{attendance.morning ? "✓" : ""}</td>
                    <td>{attendance.afternoon ? "✓" : ""}</td>
                  </React.Fragment>
                ))}
                <td></td>
              </tr>
            ))}
          </tbody>
        </Table>

        <Row className="mt-5 text-left">
          <Col md={6}>
            <strong>Prepared by:</strong>
            <div
              style={{
                marginTop: "60px",
                borderTop: "1px dashed black",
                width: "60%",
                margin: "auto",
              }}
            ></div>
          </Col>
          <Col md={6}>
            <strong>Approved by:</strong>
            <div
              style={{
                marginTop: "60px",
                borderTop: "1px dashed black",
                width: "60%",
                margin: "auto",
              }}
            ></div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default AttendanceSheet;
