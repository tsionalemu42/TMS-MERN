import React, { useState } from "react";

const MonthSelector = ({ selectedMonth, setSelectedMonth, monthLabel = "Month:" }) => {
    const months = [
        { id: 11, label: "Hamle" },
        { id: 12, label: "Nehase" },
        { id: 13, label: "Pagume" },
        { id: 1, label: "Meskerem" },
        { id: 2, label: "Tikimt" },
        { id: 3, label: "Hidar" },
        { id: 4, label: "Tahisas" },
        { id: 5, label: "Tir" },
        { id: 6, label: "Yekatit" },
        { id: 7, label: "Megabit" },
        { id: 8, label: "Miazia" },
        { id: 9, label: "Ginbot" },
        { id: 10, label: "Sene" },
    ];

    return (
        <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>{monthLabel}</label>
            <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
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
                {months.map((monthItem) => (
                    <option key={monthItem.id} value={monthItem.id}>
                        {monthItem.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default MonthSelector;
