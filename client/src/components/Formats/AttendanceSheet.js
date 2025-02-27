import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Spinner, Alert, Button, Table } from "react-bootstrap";
import * as XLSX from "xlsx";
import { useReactToPrint } from "react-to-print";

const AttendanceSheet = ({ scheduleId, scheduleDetails }) => {
  const [attendanceData, setAttendanceData] = useState(null);
  const [organizationMap, setOrganizationMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const printRef = useRef();

  const { schedule_name, start_date, end_date, role, room_id } =
    scheduleDetails || {};

  useEffect(() => {
    const fetchOrganizations = async () => {
      try { 
        const response = await axios.get("/api/organizations");
        const organizations = response.data;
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
    XLSX.writeFile(workbook, `Attendance_${schedule_name}.xlsx`);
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
        <Button variant="secondary" onClick={handlePrint}>
          Print
        </Button>
      </div>

      <div ref={printRef}>
        <div className="text-center">
          <h5>
            <b>MoF-Ibex/Ifmis Project Office</b>
          </h5>
          <h5>
            <b>Ifmis Attendance Sheet for Trainees</b>
          </h5>
        </div>
        <div>
          <strong>Module:</strong> {role ? role.role_name : "N/A"}
        </div>
        <div>
          <strong>Training Date:</strong>{" "}
          {start_date ? new Date(start_date).toLocaleDateString() : "N/A"} -{" "}
          {end_date ? new Date(end_date).toLocaleDateString() : "N/A"}
        </div>
        <div>
          <strong>Training location:</strong>{" "}
          {room_id ? room_id.join(", ") : "N/A"}
        </div>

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
      </div>
    </div>
  );
};

export default AttendanceSheet;
