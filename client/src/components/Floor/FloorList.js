// src/components/Floor/FloorList.js
import React from "react";

const FloorList = ({ floorData, setSelectedFloor }) => {
  return (
    <div>
      <h3>Floors</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Floor Number
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {floorData && floorData.length > 0 ? (
            floorData.map((floor, index) => (
              <tr
                key={floor._id || index} // Fallback to index if _id is not available
                onClick={() => setSelectedFloor(floor)} // Click selects the floor
                style={{ cursor: "pointer" }}
              >
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {floor.floorNumber || `Floor ${index + 1}`}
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
                No floors available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FloorList;
