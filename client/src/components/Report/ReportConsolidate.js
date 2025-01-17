import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTable } from "react-table";

const ReportConsolidate = () => {
  const [data, setData] = useState([]);

  // useEffect(() => {
  //   // Fetch data from your backend  "http://localhost:5000/api/
  //   axios.get("http://localhost:5000/api/report-data").then((response) => {
  //     setData(response.data);
  //   });
  // }, []);

  useEffect(() => {
    // Fetch data from your backend
    axios
      .get("http://localhost:5000/api/report-data")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        if (error.response) {
          // The request was made, and the server responded with a status code
          // that falls out of the range of 2xx
          console.error("Error Response:", error.response.data);
          console.error("Error Status:", error.response.status);
          console.error("Error Headers:", error.response.headers);
        } else if (error.request) {
          // The request was made, but no response was received
          console.error("Error Request:", error.request);
        } else {
          // Something happened in setting up the request that triggered an Error
          console.error("Error Message:", error.message);
        }
      });
  }, []);

  const columns = React.useMemo(
    () => [
      {
        Header: "Budget Year",
        accessor: "budgetYear",
      },
      // Dynamically generate columns for each role and gender
      // Example for 'Budget' role
      {
        Header: "Budget",
        columns: [
          {
            Header: "Male",
            accessor: "budget.male",
          },
          {
            Header: "Female",
            accessor: "budget.female",
          },
          {
            Header: "Total",
            accessor: "budget.total",
          },
        ],
      },
      // Repeat for other roles...
    ],
    []
  );

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data });

  return (
    <table {...getTableProps()}>
      <thead>
        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()}>
            {headerGroup.headers.map((column) => (
              <th {...column.getHeaderProps()}>{column.render("Header")}</th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...getTableBodyProps()}>
        {rows.map((row) => {
          prepareRow(row);
          return (
            <tr {...row.getRowProps()}>
              {row.cells.map((cell) => (
                <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default ReportConsolidate;
