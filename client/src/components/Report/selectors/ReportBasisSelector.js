import React, { useState } from "react";

const ReportBasisSelector = ({ selectedReportBasis, setSelectedReportBasis }) => {
    const reportOptions = [
        { id: "organizations", label: "Organizations" },
        { id: "trainingCenters", label: "Training Centers" },
        { id: "sessionsPerRole", label: "Sessions (per Role)" }
    ];

    // Toggle checkbox selection
    const handleCheckboxChange = (id) => {
        setSelectedReportBasis((prevSelected) =>
            prevSelected.includes(id)
                ? prevSelected.filter((item) => item !== id) // Remove if already selected
                : [...prevSelected, id] // Add if not selected
        );
    };

    return (
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "flex-start" }}>
            {/* Title on the left */}
            <label style={{ fontWeight: "bold", marginRight: "20px", whiteSpace: "nowrap" }}>
                Report Basis:
            </label>

            {/* Checkboxes stacked on the right */}
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                {reportOptions.map((option) => (
                    <label key={option.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <input
                            type="checkbox"
                            className="form-check-input"

                            id={option.id}
                            checked={selectedReportBasis.includes(option.id)}
                            onChange={() => handleCheckboxChange(option.id)}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default ReportBasisSelector;
