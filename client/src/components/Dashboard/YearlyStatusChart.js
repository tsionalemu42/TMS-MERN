import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from "chart.js";
import axios from "axios";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement);

const YearlyStatusChart = () => {
    const [title, setTitle] = useState(null);
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            // {
            //     label: "",
            //     data: [],
            //     backgroundColor: "rgba(75, 192, 192, 0.2)",
            //     borderColor: "rgba(75, 192, 192, 1)",
            //     borderWidth: 1,
            // },
        ],
    });
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const enrollmentResponse = await axios.get(`api/enrollments/dashboard/yearly-status`);
                // const scheduleResponse = await axios.get(`api/schedules/dashboard/yearly-status`);
                
                const enrollmentData = enrollmentResponse.data;
                // const scheduleData = scheduleResponse.data;

                const labels = enrollmentData.data.map(item => item.fiscalYear || "Undefined Year");
                const enrollmentCounts = enrollmentData.data.map(item => item.traineeCount);
                // const scheduleCounts = scheduleData.data.map(item => item.sessionCount);
                const scheduleCounts = enrollmentData.data.map(item => item.sessionCount);

                // const enrollmentLegend = enrollmentData.legend;
                // const scheduleLegend = scheduleData.legend;

                const title = enrollmentData.title;                

                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            // label: enrollmentLegend,
                            label: "Total Trainees",
                            data: enrollmentCounts,
                            backgroundColor: "rgba(75, 192, 192, 0.2)",
                            borderColor: "rgba(75, 192, 192, 1)",
                            borderWidth: 1,

                        },
                        {
                            // label: scheduleLegend,
                            label: "Total Sessions",
                            data: scheduleCounts,
                            backgroundColor: "rgba(255, 99, 132, 0.2)",
                            borderColor: "rgba(255, 99, 132, 1)",
                            borderWidth: 1,
                        },
                    ],
                });

                setTitle(title);
            } catch (err) {
                console.error("Error fetching yearly count from api:", err);
                setError("Failed to fetch yearly count from api.");
            }
        };
        fetchData();
    }, []); 

    return (
        <div>
            {error && <p style={{ color: "red" }}>{error}</p>}
                <Card className="shadow-sm h-100">
                    <Card.Body>
                        <Card.Title>
                            <center>{title}</center>
                        </Card.Title>
                        <Bar 
                            data={chartData} 
                            options={{ 
                                responsive: true,
                                plugins: {
                                    datalabels: {
                                        display: false,
                                    },
                                    legend: { position: "top"},
                                }, 
                            }} 
                        />
                    </Card.Body>
                </Card>
        </div>
    );
};

export default YearlyStatusChart;