import React from "react";

const ConsolidationGroupSelector = ({ selectedConsolidationGroup, setSelectedConsolidationGroup }) => {
    const reportOptions = [
        { id: "organization", label: "Organization" },
        { id: "role", label: "Role" },
        { id: "gender", label: "Gender" },
    ];

    // Handle radio button change
    const handleRadioChange = (id) => {
        setSelectedConsolidationGroup(id); // Only one id can be selected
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
                            name="consolidation"
                            id={option.id}
                            checked={selectedConsolidationGroup === option.id} // Only the selected one will be checked
                            onChange={() => handleRadioChange(option.id)} // Update state with selected option
                            style={{ accentColor: "#0044ff" }} // Only changes selection color

                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default ConsolidationGroupSelector;
