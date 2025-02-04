import React, { useEffect, useState } from "react";
import { Col, Card } from "react-bootstrap";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from "chart.js";
import axios from "axios";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement);

const AnnualProgressChart = () => {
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

    useEffect(() => {const fetchData = async () => {
        try {
            const response = await axios.get(`api/enrollments/dashboard/current-year-status`);
            const title = response.data.title;
            const data = response.data.data;
            const legend = response.data.legend;
    
            // Define the month index mapping
            const monthIndexMapping = {
                "January": 1,
                "February": 2,
                "March": 3,
                "April": 4,
                "May": 5,
                "June": 6,
                "July": 7,
                "August": 8,
                "September": 9,
                "October": 10,
                "November": 11,
                "December": 12,
            };
    
            // Initialize all months with `null` instead of `0`
            const allMonths = [
                "January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"
            ];
    
            // Create the counts array with `null` for months after the provided data
            let monthlyCounts = new Array(12).fill(null);
    
            // Populate monthlyCounts based on the response data
            data.forEach(item => {
                const monthIndex = monthIndexMapping[item.month] - 1; // Get 0-based index
                monthlyCounts[monthIndex] = item.count;
            });
    
            // Remove trailing null values to prevent drawing lines for months without data
            const trimmedCounts = monthlyCounts.map((count, index) => {
                if (data.find(d => d.month === allMonths[index])) {
                    return count;
                }
                return null;
            });
    
            console.log("Trimmed Counts:", trimmedCounts);
    
            // Set the chart data
            setChartData({
                labels: allMonths,
                datasets: [
                    {
                        label: legend,
                        data: trimmedCounts, // Use trimmed counts
                        backgroundColor: "rgba(75, 192, 192, 0.2)",
                        borderColor: "rgba(75, 192, 192, 1)",
                        borderWidth: 2,
                        tension: 0.4, // Smooth curve
                        fill: true,  // Fill under the line
                    },
                ],
            });
    
            // Set the chart title
            setTitle(title);
        } catch (err) {
            console.error("Error fetching current year progress from API:", err);
            setError("Failed to fetch current year progress from API.");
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
                        <Line 
                            data={chartData} 
                            options={{ 
                                responsive: true,
                                plugins: {
                                    datalabels: {
                                        display: false,
                                    },
                                    legend: {
                                        display: true,
                                        position: "top",
                                    },
                                    tooltip: {
                                        callbacks: {
                                            label: function (context) {
                                                return `${context.dataset.label}: ${context.raw || 0}`;
                                            },
                                        },
                                    },
                                },
                                scales: {
                                    x: {
                                        title: {
                                            display: true,
                                            text: "Months",
                                        },
                                        grid: {
                                            display: false, // Remove gridlines for X-axis
                                        },
                                    },
                                    y: {
                                        title: {
                                            display: true,
                                            text: "Count",
                                        },
                                        beginAtZero: true, // Start Y-axis at 0
                                    },
                                },
                                elements: {
                                    line: {
                                        spanGaps: false, // Do not draw lines for null/missing data
                                    },
                                },
                            }} 
                        />

                    </Card.Body>
                </Card>
        </div>
    );
};

export default AnnualProgressChart;
