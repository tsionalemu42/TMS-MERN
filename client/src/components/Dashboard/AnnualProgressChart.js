import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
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
                "Hamle": 1,
                "Nehase": 2,
                "Pagume": 3,
                "Meskerem": 4,
                "Tikimt": 5,
                "Hidar": 6,
                "Tahisas": 7,
                "Tir": 8,
                "Yekatit": 9,
                "Megabit": 10,
                "Miazia": 11,
                "Ginbot": 12,
                "Sene": 13,
            };
    
            // Initialize all months with `null` instead of `0`
            const allMonths = [
                "Hamle", "Nehase", "Pagume", "Meskerem", "Tikimt", "Hidar", "Tahisas",
                "Tir", "Yekatit", "Megabit", "Miazia", "Ginbot", "Sene"
            ];
    
            // Create the counts array with `null` for months after the provided data
            let monthlyCounts = new Array(13).fill(0);
            const currentMonthIndex = response.data.currentMonthIndex; // Get from API
            console.log("Current Month Index:", currentMonthIndex);

            // Populate monthlyCounts based on the response data
            data.forEach(item => {
                const monthIndex = monthIndexMapping[item.month] - 1; // Get 0-based index
                monthlyCounts[monthIndex] = item.count;
            });
    
            // Remove trailing null values to prevent drawing lines for months without data
            // Trim trailing null and zero values **AFTER** current month index
            const trimmedCounts = monthlyCounts.slice(0, currentMonthIndex + 1); // Limit to current month

            // Start trimming from the last month towards the first non-zero value
            let lastValidIndex = trimmedCounts.length - 1;
            while (lastValidIndex >= 0 && (trimmedCounts[lastValidIndex] === 0 || trimmedCounts[lastValidIndex] === null)) {
                lastValidIndex--;
            }

            // Keep only the necessary data
            // const finalCounts = trimmedCounts.slice(0, lastValidIndex + 1).map((count, index) => {
            //     return data.find(d => d.month === allMonths[index]) ? count : null;
            // });

            // console.log("currentMonthIndex", currentMonthIndex);
            // // Remove trailing zero values from the last month until a non-zero value is found
            // let trimmedCounts = monthlyCounts.slice(0, currentMonthIndex + 1); // Copy the original array
            // for (let i = trimmedCounts.length - 1; i >= 0; i--) {
            //     if (trimmedCounts[i] !== 0) {
            //         break; // Stop trimming when a non-zero value is found
            //     }
            //     trimmedCounts[i] = null; // Set trailing zeros to null
            // }
            // Ensure we only include data up to the current Ethiopian month

            // console.log("Original Monthly Counts:", monthlyCounts);
            // console.log("Current Month Index:", currentMonthIndex);
            // let trimmedCounts = monthlyCounts.slice(0, currentMonthIndex + 1);

            // // Remove trailing zero values (only if they are at the end)
            // while (trimmedCounts.length > 0 && trimmedCounts[trimmedCounts.length - 1] === 0) {
            //     trimmedCounts.pop();
            // }

    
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
