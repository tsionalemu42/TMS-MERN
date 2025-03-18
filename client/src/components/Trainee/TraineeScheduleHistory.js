
import React, { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";
import Modal from "react-modal";

// Ensure the app element is set for accessibility
Modal.setAppElement("#root");

const TraineeScheduleHistory = ({ traineeId }) => {
  const [traineeHistory, setTraineeHistory] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTraineeHistory = async () => {
      setError(null);
      setTraineeHistory([]);
      setLoading(true);
      try {
        const response = await axios.get(
          `/api/trainees/schedule-history/${traineeId}`
        );
        setTraineeHistory(response.data?.traineeHistory || []);
      } catch (err) {
        console.error("Error fetching trainee history:", err);
        setError(
          err.response?.data?.message ||
            "Failed to fetch trainee schedule history. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (traineeId) fetchTraineeHistory();
  }, [traineeId]);

  return (
    <HistoryContainer>
      {loading && <p>Loading...</p>}
      {error && <Error>{error}</Error>}
      {traineeHistory.length > 0 ? (
        <StyledTable>
          <thead>
            <tr>
              <TableHeader>Organization</TableHeader>
              <TableHeader>Reference Number</TableHeader>
              <TableHeader>Training Type</TableHeader>
              <TableHeader>Role</TableHeader>
              <TableHeader>Training Date</TableHeader>
              <TableHeader>Training Status</TableHeader>
              <TableHeader>Issued Date</TableHeader>
              <TableHeader>Certificate Status</TableHeader>
            </tr>
          </thead>
          <tbody>
            {traineeHistory.map((history) => (
              <TableRow key={history.enrollmentId}>
                <TableCell>{history.requestedOrganization || "N/A"}</TableCell>
                <TableCell>{history.reference_number || "N/A"}</TableCell>
                <TableCell>{history.trainingType || "N/A"}</TableCell>
                <TableCell>{history.roleName || "N/A"}</TableCell>
                <TableCell>
                  {history.start_date_ec || "N/A"} {"- "}
                  {history.end_date_ec || "N/A"}
                </TableCell>
                <TableCell>{history.status || "N/A"}</TableCell>
                <TableCell>{history.approved_date || "N/A"}</TableCell>
                <TableCell>
                  {history.certificateStatus === "Issued" ? (
                    // <a
                    //   href={`/certificate/${history.trainee._id}`}
                    //   target="_blank"
                    //   rel="noopener noreferrer"
                    // >

                    //   View Certificate
                    // </a>
                    <a
                      href={`http://localhost:5000/api/certificate/pdf/${traineeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate
                    </a>
                  ) : (
                    history.certificateStatus
                  )}
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </StyledTable>
      ) : (
        !loading && <p>No history available.</p>
      )}
    </HistoryContainer>
  );
};

const HistoryContainer = styled.div`
  padding: 0px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: auto; /* Let the columns adjust based on content */
`;

const TableHeader = styled.th`
  padding: 10px;
  border: 1px solid #ddd;
  background-color: #f4f4f4;
  text-align: left;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid #ddd;
`;

const TableCell = styled.td`
  padding: 2px;
  border: 1px solid #ddd;
  text-align: left;
`;

const Error = styled.div`
  color: red;
  margin-top: 10px;
`;

export default TraineeScheduleHistory;
