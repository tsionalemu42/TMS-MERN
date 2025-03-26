import React from "react";

const TrainingGroupSelector = ({ selectedTrainingGroup, setSelectedTrainingGroup }) => {
    const reportOptions = [
        { id: "schedule", label: "Schedule" },
        { id: "request", label: "Request" },
        { id: "organization", label: "Organization" },
        { id: "role", label: "Role" },
        { id: "status", label: "Status" },
    ];

    // Handle radio button change
    const handleRadioChange = (id) => {
        setSelectedTrainingGroup(id); // Only one id can be selected
    };

    return (
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "flex-start" }}>
            {/* Title on the left */}
            <label style={{ fontWeight: "bold", marginRight: "20px", whiteSpace: "nowrap" }}>
                Group By:
            </label>

            {/* Radio buttons stacked on the right */}
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                {reportOptions.map((option) => (
                    <label key={option.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <input
                            type="radio"
                            name="reportBasis"
                            id={option.id}
                            checked={selectedTrainingGroup === option.id}
                            onChange={() => handleRadioChange(option.id)}
                            style={{ accentColor: "#0044ff" }} // Only changes selection color
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default TrainingGroupSelector;
