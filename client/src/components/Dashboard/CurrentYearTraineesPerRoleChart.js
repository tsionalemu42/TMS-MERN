// import React, { useEffect, useState } from "react";
// import { Col, Card } from "react-bootstrap";
// import { Pie } from "react-chartjs-2";
// import {
//     Chart as ChartJS,
//     ArcElement,
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     Title,
//     Tooltip,
//     Legend,
//     PointElement,
//     LineElement,
// } from "chart.js";
// import axios from "axios";
// import ChartDataLabels from "chartjs-plugin-datalabels";

// // Register Chart.js components
// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     Title,
//     Tooltip,
//     Legend,
//     PointElement,
//     LineElement,
//     ArcElement,
//     ChartDataLabels
// );

// // Custom plugin for independent data labels
// const customLabelsPlugin = {
//     id: "customLabels",
//     afterDraw(chart) {
//         const { ctx, data } = chart;
//         const dataset = data.datasets[0];
//         const meta = chart.getDatasetMeta(0);

//         ctx.save();

//         dataset.data.forEach((value, index) => {
//             const metaElement = meta.data[index];
//             if (!metaElement) return;

//             const { x, y } = metaElement.tooltipPosition();

//             // Draw the custom labels
//             ctx.font = "bold italic 14px Arial";
//             ctx.fillStyle = "gray";
//             ctx.textAlign = "center";
//             ctx.textBaseline = "middle";
//             ctx.fillText(`${value}`, x + 0, y + 0); // Adjust position
//         });

//         ctx.restore();
//     },
// };

// const TraineePerRoleChart = () => {
//     const [title, setTitle] = useState(null);
//     const [chartData, setChartData] = useState({
//         labels: [],
//         datasets: [
//             {
//                 label: "",
//                 data: [],
//                 backgroundColor: [
//                     "rgba(75, 192, 192, 0.2)",
//                     "rgba(255, 99, 132, 0.2)",
//                     "rgba(54, 162, 235, 0.2)",
//                     "rgba(255, 206, 86, 0.2)",
//                     "rgba(153, 102, 255, 0.2)",
//                     "rgba(255, 159, 64, 0.2)",
//                 ],
//                 borderColor: [
//                     "rgba(75, 192, 192, 1)",
//                     "rgba(255, 99, 132, 1)",
//                     "rgba(54, 162, 235, 1)",
//                     "rgba(255, 206, 86, 1)",
//                     "rgba(153, 102, 255, 1)",
//                     "rgba(255, 159, 64, 1)",
//                 ],
//                 borderWidth: 1,
//             },
//         ],
//     });

//     const [error, setError] = useState(null);
//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const response = await axios.get(
//                     `api/enrollments/dashboard/current-trainees-by-role`
//                 );
//                 const title = response.data.title;
//                 const data = response.data.data;
    
//                 // Filter out items with totalTrainees equal to 0
//                 const filteredData = data.filter((item) => item.totalTrainees > 0);
    
//                 const labels = filteredData.map((item) => item.role_name || "Undefined Org");
//                 const counts = filteredData.map((item) => item.totalTrainees);
    
//                 setChartData({
//                     labels: labels,
//                     datasets: [
//                         {
//                             data: counts,
//                             backgroundColor: [
//                                 "rgba(75, 192, 192, 0.2)",
//                                 "rgba(255, 99, 132, 0.2)",
//                                 "rgba(54, 162, 235, 0.2)",
//                                 "rgba(255, 206, 86, 0.2)",
//                                 "rgba(153, 102, 255, 0.2)",
//                                 "rgba(255, 159, 64, 0.2)",
//                             ],
//                             borderColor: [
//                                 "rgba(75, 192, 192, 1)",
//                                 "rgba(255, 99, 132, 1)",
//                                 "rgba(54, 162, 235, 1)",
//                                 "rgba(255, 206, 86, 1)",
//                                 "rgba(153, 102, 255, 1)",
//                                 "rgba(255, 159, 64, 1)",
//                             ],
//                             borderWidth: 1,
//                         },
//                     ],
//                 });
//                 setTitle(title);
//             } catch (err) {
//                 console.error("Error fetching total trainees per role from api:", err);
//                 setError("Failed to fetch total trainees per role from api.");
//             }
//         };
    
//         fetchData();
//     }, []);
    
//     return (
//         <div>
//             {error && <p style={{ color: "red" }}>{error}</p>}
//                 <Card className="shadow-sm h-100">
//                 <Card.Body className="d-flex flex-column justify-content-between">
//                     <div className="chart-container" style={{ width: '100%', height: '140%' }}>
//                         {/* <Card.Title>
//                             <center>{title}</center>
//                         </Card.Title> */}
//                         <Pie
//                             data={chartData}
//                             options={{
//                                 responsive: true,
//                                 plugins: {
//                                     // title: {
//                                     //     display: true, // Enable the title
//                                     //     text: `${title}`, // The text of the title
//                                     //     position: "bottom", // Position the title below the chart
//                                     //     font: {
//                                     //         size: 16, // Adjust the font size if needed
//                                     //         weight: "bold", // Make the title bold
//                                     //     },
//                                     //     padding: {
//                                     //         top: 20, // Optional padding above the title
//                                     //         bottom: -10, // Optional padding below the title
//                                     //     },
//                                     // },
//                                     legend: {
//                                         display: false, // Disable external legend
//                                     },
//                                     datalabels: {
//                                         color: "black", // Color for values inside slices
//                                         font: {
//                                             size: 14,
//                                         },
//                                         formatter: (value, context) => {
//                                             const label =
//                                                 context.chart.data.labels[
//                                                     context.dataIndex
//                                                 ];
//                                             return `${label}`; // Display label inside pie
//                                         },
//                                         anchor: "end",
//                                         align: "start",
//                                         offset: -20,
//                                     },
//                                 },

//                                 layout: {
//                                     padding: {
//                                         top: 20, // Add top padding
//                                         bottom: 20, // Add bottom padding
//                                         left: 20, // Add left padding
//                                         right: 20, // Add right padding
//                                     },
//                                 },
//                             }}
//                             plugins={[customLabelsPlugin]} // Add the custom plugin
//                         />
//                         <Card.Title className="text-center mt-10" style={{ fontSize: '14px', marginTop: '35px', fontStyle: 'italic' }}>
//                             {title}
//                         </Card.Title>
//                         </div>
//                     </Card.Body>
                    
//                 </Card>
//         </div>
//     );
// };

// export default TraineePerRoleChart;

import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    PointElement,
    LineElement,
} from "chart.js";
import axios from "axios";
import ChartDataLabels from "chartjs-plugin-datalabels";

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    PointElement,
    LineElement,
    ArcElement,
    ChartDataLabels
);

// Custom plugin for independent data labels
const customLabelsPlugin = {
    id: "customLabels",
    afterDraw(chart) {
        const { ctx, data, chartArea } = chart;
        const dataset = data.datasets[0];
        const meta = chart.getDatasetMeta(0);

        // Calculate the center of the pie chart from the chartArea
        const centerX = chartArea.left + (chartArea.right - chartArea.left) / 2;
        const centerY = chartArea.top + (chartArea.bottom - chartArea.top) / 2;

        // Define an offset factor (e.g., 1.2 pushes labels 20% further from the center)
        const factor = 1.4;

        ctx.save();

        dataset.data.forEach((value, index) => {
            const metaElement = meta.data[index];
            if (!metaElement) return;

            // Get default tooltip position
            const pos = metaElement.tooltipPosition();
            // Compute vector from center to tooltip position
            const dx = pos.x - centerX;
            const dy = pos.y - centerY;
            // Offset the position radially
            const newX = centerX + dx * factor;
            const newY = centerY + dy * factor;

            ctx.font = "italic 13px Arial"; // Adjust font size as needed
            ctx.fillStyle = "gray";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(`${value}`, newX, newY);
        });

        ctx.restore();
    },
};


const TraineePerRoleChart = () => {
    const [title, setTitle] = useState(null);
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: "",
                data: [],
                backgroundColor: [
                    "rgba(75, 192, 192, 0.2)",
                    "rgba(255, 99, 132, 0.2)",
                    "rgba(54, 162, 235, 0.2)",
                    "rgba(255, 206, 86, 0.2)",
                    "rgba(153, 102, 255, 0.2)",
                    "rgba(255, 159, 64, 0.2)",
                ],
                borderColor: [
                    "rgba(75, 192, 192, 1)",
                    "rgba(255, 99, 132, 1)",
                    "rgba(54, 162, 235, 1)",
                    "rgba(255, 206, 86, 1)",
                    "rgba(153, 102, 255, 1)",
                    "rgba(255, 159, 64, 1)",
                ],
                borderWidth: 1,
            },
        ],
    });

    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(
                    `api/enrollments/dashboard/current-trainees-by-role`
                );
                const title = response.data.title;
                const data = response.data.data;
                
                // Filter out items with totalTrainees equal to 0
                const filteredData = data.filter((item) => item.totalTrainees > 0);
    
                const labels = filteredData.map((item) => item.short_name || "Unknown Role");
                const counts = filteredData.map((item) => item.totalTrainees);
    
                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            data: counts,
                            backgroundColor: [
                                "rgba(75, 192, 192, 0.2)",
                                "rgba(255, 99, 132, 0.2)",
                                "rgba(54, 162, 235, 0.2)",
                                "rgba(255, 206, 86, 0.2)",
                                "rgba(153, 102, 255, 0.2)",
                                "rgba(255, 159, 64, 0.2)",
                            ],
                            borderColor: [
                                "rgba(75, 192, 192, 1)",
                                "rgba(255, 99, 132, 1)",
                                "rgba(54, 162, 235, 1)",
                                "rgba(255, 206, 86, 1)",
                                "rgba(153, 102, 255, 1)",
                                "rgba(255, 159, 64, 1)",
                            ],
                            borderWidth: 1,
                        },
                    ],
                });
                setTitle(title);
            } catch (err) {
                console.error("Error fetching total trainees per role from api:", err);
                setError("Failed to fetch total trainees per role from api.");
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            {error && <p style={{ color: "red" }}>{error}</p>}
                <Card className="shadow-sm h-100">
                    <Card.Body>
                        <Pie
                            data={chartData}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: {
                                        display: false, // Disable external legend
                                    },
                                    datalabels: {
                                        color: "rgb(82, 81, 81)", // Color for values inside slices
                                        font: {
                                            size: 13,
                                        },
                                        formatter: (value, context) => {
                                            const label =
                                                context.chart.data.labels[
                                                    context.dataIndex
                                                ];
                                            return `${label}`; // Display label inside pie
                                        },
                                        anchor: "end",
                                        align: "start",
                                        offset: -15,
                                    },
                                },

                                layout: {
                                    padding: {
                                        top: 20, // Add top padding
                                        bottom: 20, // Add bottom padding
                                        left: 20, // Add left padding
                                        right: 20, // Add right padding
                                    },
                                },
                            }}
                            plugins={[customLabelsPlugin]} // Add the custom plugin
                        />

                        <Card.Title className="text-center mt-10" style={{ fontSize: '14px', marginTop: '35px', fontStyle: 'italic'}}>
                            {title}
                        </Card.Title>
                                                
                    </Card.Body>
                </Card>
        </div>
    );
};

export default TraineePerRoleChart;
