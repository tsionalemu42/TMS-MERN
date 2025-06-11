import React, { useEffect, useState } from "react";
import axios from "axios";
import Table from "react-bootstrap/Table";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import PropTypes from "prop-types";
import { format } from "date-fns";

const ReportSchedule = ({ startDate, endDate }) => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          "http://localhost:5000/api/reports/generateReport",
          {
            params: { startDate, endDate },
          }
        );
        setReportData(data || []);
      } catch (err) {
        setError("Failed to fetch report data");
        setReportData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [startDate, endDate]);

  if (loading)
    return (
      <div className="d-flex justify-content-center my-4">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );

  if (error)
    return (
      <Alert variant="danger" className="text-center">
        {error}
      </Alert>
    );

  return (
    <div style={{ overflowX: "auto" }}>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Schedule Name</th>
            <th>Role Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Training Type</th>
            <th>Trainee Count</th>
          </tr>
        </thead>
        <tbody>
          {reportData.length > 0 ? (
            reportData.map((row, index) => (
              <tr key={index}>
                <td>{row.schedule_name}</td>
                <td>{row.role_name.en}</td>
                <td>{format(new Date(row.start_date), "MM/dd/yyyy")}</td>
                <td>{format(new Date(row.end_date), "MM/dd/yyyy")}</td>
                <td>{row.schedule_status}</td>
                <td>{row.training_type}</td>
                <td>{row.trainees.length}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No data available for the selected filters.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

ReportSchedule.propTypes = {
  startDate: PropTypes.string.isRequired,
  endDate: PropTypes.string.isRequired,
};

export default ReportSchedule;
