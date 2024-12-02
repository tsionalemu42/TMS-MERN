// src/components/Building/BuildingList.js
import React from "react";

const BuildingList = ({ buildingData, setSelectedBuilding }) => {
  return (
    <div>
      <h3>Buildings</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Building Name
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {buildingData && buildingData.length > 0 ? (
            buildingData.map((building) => (
              <tr
                key={building._id} // Each building's unique ID
                onClick={() => setSelectedBuilding(building)} // Click selects the building
                style={{ cursor: "pointer" }}
              >
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {building.buildingName}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.stopPropagation(); /* Call edit function */
                    }}
                  >
                    Edit
                  </a>{" "}
                  |
                  <a
                    href="#"
                    onClick={(e) => {
                      e.stopPropagation(); /* Call delete function */
                    }}
                  >
                    Delete
                  </a>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="2"
                style={{
                  textAlign: "center",
                  border: "1px solid #ccc",
                  padding: "8px",
                }}
              >
                No buildings available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BuildingList;
