// src/pages/RequestPage.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import RequestForm from "../components/Request/RequestForm";
//import TraineeScheduleHistory from "../components/Trainee/TraineeScheduleHistory"; // Importing the TraineeScheduleHistory component

const RequestPage = () => {
  const [requests, setRequests] = useState([]);
  const [currentRequest, setCurrentRequest] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get("/api/requests");
      setRequests(response.data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  const handleRequestSubmit = async (request) => {
    try {
      if (currentRequest) {
        await axios.patch(`/api/requests/${currentRequest._id}`, request);
      } else {
        await axios.post("/api/requests", request);
      }
      fetchRequests();
      setCurrentRequest(null);
    } catch (error) {
      console.error("Error submitting request:", error);
    }
  };

  const handleEditClick = (request) => {
    setCurrentRequest(request);
  };

  const handleDeleteClick = async (id) => {
    try {
      await axios.delete(`/api/requests/${id}`);
      fetchRequests();
    } catch (error) {
      console.error("Error deleting request:", error);
    }
  };

  return (
    <div>
      {/* <h1>Trainee Search</h1>
      <TraineeScheduleHistory /> Adding TraineeScheduleHistory component */}
      <h1>Request Management</h1>
      <RequestForm
        onSubmit={handleRequestSubmit}
        currentRequest={currentRequest}
      />
      <h2>Requests List</h2>
      <ul>
        {requests.map((request) => (
          <li key={request._id}>
            {request.reference_number} -{" "}
            {new Date(request.request_date).toLocaleDateString()}
            <button onClick={() => handleEditClick(request)}>Edit</button>
            <button onClick={() => handleDeleteClick(request._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RequestPage;
