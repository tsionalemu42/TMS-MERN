import React, { useEffect, useState } from "react";
import { Col, Card } from "react-bootstrap";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from "chart.js";
import axios from "axios";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement);

const OrganizationChart = () => {
    const [title, setTitle] = useState(null);
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: "",
                data: [],
                backgroundColor: "rgba(75, 192, 192, 0.2)",
                borderColor: "rgba(75, 192, 192, 1)",
                borderWidth: 1,
            },
        ],
    });
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`api/trainees/dashboard/top-organizations`);
                const title = response.data.title;
                const data = response.data.data;
                const legend = response.data.legend;
                const labels = data.map(item => item.organization || "Undefined Org");
                const counts = data.map(item => item.totalTrainees);

                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: legend,
                            data: counts,
                            backgroundColor: "rgba(75, 192, 192, 0.2)",
                            borderColor: "rgba(75, 192, 192, 1)",
                            borderWidth: 1,

                        },
                    ],
                });
                setTitle(title);
            } catch (err) {
                console.error("Error fetching top organizations from api:", err);
                setError("Failed to fetch top organizations from api.");
            }
        };
        fetchData();
    }, []); 

    return (
        <div>
            {error && <p style={{ color: "red" }}>{error}</p>}
                <Card className="shadow-sm h-100">
                    <Card.Body>
                        <Card.Title><center>{title}</center></Card.Title>
                        <Bar 
                            data={chartData} 
                            options={{ 
                                responsive: true,
                                plugins: {
                                    datalabels: {
                                        display: false,
                                    },
                                },
                            }} 
                        />
                    </Card.Body>
                </Card>
        </div>
    );
};

export default OrganizationChart;