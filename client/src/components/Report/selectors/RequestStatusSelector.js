import React, { useEffect, useState } from "react";

const RequestStatusSelector = ({ selectedRequestStatus, setSelectedRequestStatus }) => {
    const [status] = useState(["All", "Pending", "Enrolled", "Rejected"]);

    return (
        <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>Select Request Status:</label>
            <select
                value={selectedRequestStatus}
                onChange={(e) => setSelectedRequestStatus(e.target.value)} // Use setSelectedStatus to update the selected value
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
                    <option key={statusItem} value={statusItem}

                    >
                        {statusItem}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default RequestStatusSelector;


