import React, { useEffect, useState } from "react";
import axios from "axios";

const UpcomingScheduleSelector = ({ selectedSchedule, setSelectedSchedule }) => {
    const [schedules, setSchedules] = useState([]);

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const response = await axios.get("/api/reports/upcoming-schedules");
                setSchedules(response.data);

            } catch (error) {
                console.error("Error fetching schedules:", error);
            }
        };

        fetchSchedules();
    }, []);

    return (
        <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>Select Schedule:</label>
            <select
                value={selectedSchedule || ""}
                onChange={(e) => setSelectedSchedule(e.target.value)}
                style={{
                    width: "350px",
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    textAlign: "left",
                    color: selectedSchedule ? "#000" : "#999", // Default text in gray

                }}
            >
                <option value="" hidden>Select Schedule...</option>
                {schedules.map((schedule) => (
                    <option key={schedule._id} value={schedule._id}>
                        {schedule.schedule_name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default UpcomingScheduleSelector;
