import React, {useEffect, useState} from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";
import { Line, Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from "chart.js";
import {  BarChart, FileText, People } from 'react-bootstrap-icons';  // New icon for Trainee

import axios from "axios";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement);


const ActiveTrainees = () => {
  const [count, setCount] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await axios.get(`/api/enrollments/dashboard/active-trainees`);
        setCount(response.data.count);
      } catch (err) {
        console.error('Error fetching active trainees:', err);
        setError('Failed to fetch active trainees count.');
      }
    };
    fetchCount();
  }, []);

  return (
    <div>
        <Card className="shadow-sm h-100">
        <Card.Body>
            <div className="d-flex align-items-center">
            <People size={32} color="green" className="me-3" /> {/* New Icon for Trainee */}
            <div>
                <Card.Title>Active Trainees</Card.Title>
                <Card.Text>
                  <h4>
                    {error ? ( <span style={{ color: 'red' }}>{error}</span> ) : 
                    count !== null ? ( `${count}` ) : 
                    ( 'Loading...' )}
                  </h4>
                Total trainees enrolled
                </Card.Text>
            </div>
            </div>
        </Card.Body>
        </Card>
            
    </div>
  );
};

export default ActiveTrainees;
