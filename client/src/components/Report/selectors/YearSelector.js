import React, { useEffect, useState } from "react";
import axios from "axios";

const YearSelector = ({ selectedYear, setSelectedYear, yearLabel = "Fiscal Year:" }) => {
    const [years, setYears] = useState([]);

    useEffect(() => {
        const fetchYears = async () => {
            try {
                const response = await axios.get("/api/reports/years");
                setYears(response.data.years);

                if (response.data.years.length > 1) {
                    setSelectedYear(response.data.years[1]); // Set the second year as default if available
                } else if (response.data.years.length > 0) {
                    setSelectedYear(response.data.years[0]); // Fallback to the first year if only one exists
                }
            } catch (error) {
                console.error("Error fetching years:", error);
            }
        };

        fetchYears();
    }, [setSelectedYear]);

    return (
        <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px", padding: "0 0 10px 0" }}>{yearLabel}</label>
            <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                style={{
                    width: "120px",
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    textAlign: "center",
                }}
            >
                {years.map((year) => (
                    <option key={year} value={year}>
                        {year}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default YearSelector;
