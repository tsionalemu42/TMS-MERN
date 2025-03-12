import React, { useState } from "react";

const EnrollmentStatusSelector = ({ selectedEnrollmentStatus, setSelectedEnrollmentStatus }) => {
    const [status] = useState(["All", "Upcoming", "Enrolled", "Completed", "Incomplete", "Canceled", "Rejected"]);

    return (
        <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>Select Enrollment Status:</label>
            <select
                value={selectedEnrollmentStatus}
                onChange={(e) => setSelectedEnrollmentStatus(e.target.value)} // Use setSelectedStatus to update the selected value
                style={{
                    width: "150px",
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    // textAlign: "center",
                }}
            >
                {status.map((statusItem) => (
                    <option key={statusItem} value={statusItem}>
                        {statusItem}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default EnrollmentStatusSelector;
