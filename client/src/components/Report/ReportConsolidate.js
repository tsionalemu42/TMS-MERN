import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTable } from "react-table";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { FaFileExcel, FaFilePdf, FaPrint, FaChartBar } from "react-icons/fa";

const ReportConsolidate = () => {
  const [data, setData] = useState([]);
  const [budgetYear, setBudgetYear] = useState("");

  const fetchData = () => {
    axios
      .get(`/api/reports/report-data`, { params: { budgetYear } })
      .then((response) => {
        setData(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching data", error);
      });
  };

  useEffect(() => {
    fetchData();
  }, [budgetYear]);

  const getGenderCount = (row, role, gender) => {
    const roleData = row.roles?.find((r) => r.role === role);
    if (!roleData || !roleData.counts) return 0;

    if (gender === "Total") {
      const male = roleData.counts.find((c) => c.gender === "Male")?.count || 0;
      const female =
        roleData.counts.find((c) => c.gender === "Female")?.count || 0;
      return male + female;
    }

    return roleData.counts.find((c) => c.gender === gender)?.count || 0;
  };

  const calculateAggregatedTotals = (row, gender) => {
    if (!row.roles) return 0;

    if (gender === "Total") {
      return row.roles.reduce((sum, role) => {
        const male = role.counts.find((c) => c.gender === "Male")?.count || 0;
        const female =
          role.counts.find((c) => c.gender === "Female")?.count || 0;
        return sum + male + female;
      }, 0);
    }

    return row.roles.reduce((sum, role) => {
      return sum + (role.counts.find((c) => c.gender === gender)?.count || 0);
    }, 0);
  };

  const generateRoleColumns = (data) => {
    if (!data || data.length === 0) return [];

    const uniqueRoles = data.flatMap((d) => d.roles).map((r) => r.role);
    const distinctRoles = [...new Set(uniqueRoles)];

    return distinctRoles.map((role) => ({
      Header: role,
      id: `role_${role}`,
      columns: [
        {
          Header: "Male",
          accessor: (row) => getGenderCount(row, role, "Male"),
          id: `male_${role}`,
        },
        {
          Header: "Female",
          accessor: (row) => getGenderCount(row, role, "Female"),
          id: `female_${role}`,
        },
        {
          Header: "Total",
          accessor: (row) => getGenderCount(row, role, "Total"),
          id: `total_${role}`,
        },
      ],
    }));
  };

  const columns = React.useMemo(() => {
    if (!data || data.length === 0) {
      return [
        {
          Header: "No Data Available",
          accessor: "noData",
        },
      ];
    }

    return [
      {
        Header: "Budget Year",
        accessor: "budgetYear",
      },
      ...generateRoleColumns(data),
      {
        Header: "Aggregated Totals",
        id: "aggregated_totals",
        columns: [
          {
            Header: "Total Males",
            accessor: (row) => calculateAggregatedTotals(row, "Male"),
            id: "total_males",
          },
          {
            Header: "Total Females",
            accessor: (row) => calculateAggregatedTotals(row, "Female"),
            id: "total_females",
          },
          {
            Header: "Overall Total",
            accessor: (row) => calculateAggregatedTotals(row, "Total"),
            id: "overall_total",
          },
        ],
      },
    ];
  }, [data]);

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data });

  const exportToExcel = () => {
    if (!data || data.length === 0) {
      alert("No data available to export.");
      return;
    }

    // Generate dynamic role headers
    const distinctRoles = [
      ...new Set(data.flatMap((row) => row.roles?.map((r) => r.role) || [])),
    ];

    // Title and headers
    const title = ["Consolidated Report"];
    const headers = [
      [
        "Budget Year",
        ...distinctRoles.flatMap((role) => [role, "", ""]),
        "Aggregated Totals",
      ],
      [
        "",
        ...distinctRoles.flatMap(() => ["Male", "Female", "Total"]),
        "Total Males",
        "Total Females",
        "Overall Total",
      ],
    ];

    // Populate rows dynamically
    const rows = data.map((row) => [
      row.budgetYear,
      ...distinctRoles.flatMap((role) => [
        getGenderCount(row, role, "Male"),
        getGenderCount(row, role, "Female"),
        getGenderCount(row, role, "Total"),
      ]),
      calculateAggregatedTotals(row, "Male"),
      calculateAggregatedTotals(row, "Female"),
      calculateAggregatedTotals(row, "Total"),
    ]);

    // Create the worksheet
    const worksheet = XLSX.utils.aoa_to_sheet([title, [], ...headers, ...rows]);

    // Add merges for headers
    const merges = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: headers[0].length - 1 } }, // Merge title row
      ...distinctRoles.map((_, idx) => ({
        s: { r: 1, c: 1 + idx * 3 },
        e: { r: 1, c: 3 + idx * 3 - 1 },
      })),
    ];

    worksheet["!merges"] = merges;

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Consolidated Report");

    // Export file
    XLSX.writeFile(workbook, "Consolidated_Report.xlsx");
  };

  // const exportToPDF = () => {
  //   const doc = new jsPDF();

  //   // Collecting table headers dynamically
  //   const tableHeaders = ["Budget Year"];
  //   const roles = data.flatMap((d) => d.roles || []).map((r) => r.role);
  //   const distinctRoles = [...new Set(roles)];

  //   distinctRoles.forEach((role) => {
  //     tableHeaders.push(
  //       `${role} (Male)`,
  //       `${role} (Female)`,
  //       `${role} (Total)`
  //     );
  //   });

  //   tableHeaders.push("Total Males", "Total Females", "Overall Total");

  //   // Collecting table rows dynamically
  //   const tableRows = data.map((row) => {
  //     const rowData = [row.budgetYear];
  //     distinctRoles.forEach((role) => {
  //       rowData.push(
  //         getGenderCount(row, role, "Male"),
  //         getGenderCount(row, role, "Female"),
  //         getGenderCount(row, role, "Total")
  //       );
  //     });
  //     rowData.push(
  //       calculateAggregatedTotals(row, "Male"),
  //       calculateAggregatedTotals(row, "Female"),
  //       calculateAggregatedTotals(row, "Total")
  //     );
  //     return rowData;
  //   });

  //   doc.text("Consolidated Report", 14, 10);
  //   doc.autoTable({
  //     head: [tableHeaders],
  //     body: tableRows,
  //     startY: 20,
  //     theme: "striped",
  //   });

  //   doc.save("Report.pdf");
  // };

  const exportToPDF = () => {
    if (!data || data.length === 0) {
      alert("No data available to export.");
      return;
    }

    const doc = new jsPDF();

    // Title
    doc.text("Consolidated Report", 14, 10);

    // Generate dynamic role headers
    const distinctRoles = [
      ...new Set(data.flatMap((row) => row.roles?.map((r) => r.role) || [])),
    ];

    // Multi-level headers
    const tableHeaders = [
      [
        { content: "Budget Year", rowSpan: 2 },
        ...distinctRoles.map((role) => ({ content: role, colSpan: 3 })),
        { content: "Aggregated Totals", colSpan: 3 },
      ],
      [
        ...distinctRoles.flatMap(() => ["Male", "Female", "Total"]),
        "Total Males",
        "Total Females",
        "Overall Total",
      ],
    ];

    // Generate table rows dynamically
    const tableRows = data.map((row) => [
      row.budgetYear,
      ...distinctRoles.flatMap((role) => [
        getGenderCount(row, role, "Male"),
        getGenderCount(row, role, "Female"),
        getGenderCount(row, role, "Total"),
      ]),
      calculateAggregatedTotals(row, "Male"),
      calculateAggregatedTotals(row, "Female"),
      calculateAggregatedTotals(row, "Total"),
    ]);

    // Generate the table
    doc.autoTable({
      head: tableHeaders,
      body: tableRows,
      startY: 20,
      theme: "striped",
      styles: { fontSize: 8 },
      headStyles: { fillColor: [52, 152, 219], textColor: [255, 255, 255] },
      columnStyles: {
        0: { cellWidth: 25 }, // First column width
      },
    });

    // Save PDF
    doc.save("Consolidated_Report.pdf");
  };

  const printReport = () => {
    const printContent = document.getElementById("reportTable").outerHTML;
    const newWindow = window.open("");
    newWindow.document.write(
      `<html><head><title>Print Report</title><style>
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      th { background-color: #f4f4f4; }
      </style></head><body>${printContent}</body></html>`
    );
    newWindow.document.close();
    newWindow.print();
  };

  return (
    <div className="p-6 bg-gray-100 rounded-lg">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600 flex items-center justify-center gap-2">
          <FaChartBar size={30} /> Consolidated Report
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-gray-700 font-semibold mb-1">
            Filter by Budget Year:
          </label>
          <input
            type="text"
            value={budgetYear}
            onChange={(e) => setBudgetYear(e.target.value)}
            placeholder="Enter budget year"
            className="w-full p-2 border rounded-lg"
          />
        </div>
        <button
          onClick={fetchData}
          className="px-2  py-2 bg-blue-300 text-black rounded-lg hover:bg-blue-500"
        >
          Apply Filter
        </button>
      </div>

      <div className="overflow-x-auto">
        <table
          id="reportTable"
          {...getTableProps()}
          className="w-full table-auto border-collapse bg-white rounded-lg shadow-lg"
        >
          <thead>
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps()}
                    className="px-4 py-2 border bg-blue-100 font-bold text-gray-700"
                  >
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center p-4 border text-gray-500"
                >
                  No data available
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                prepareRow(row);
                return (
                  <tr {...row.getRowProps()}>
                    {row.cells.map((cell) => (
                      <td
                        {...cell.getCellProps()}
                        className="px-4 py-2 border text-gray-600"
                      >
                        {cell.render("Cell")}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center gap-6 mt-6">
        <FaFileExcel
          onClick={exportToExcel}
          className="text-green-600 cursor-pointer text-2xl hover:text-green-700"
        />
        <FaFilePdf
          onClick={exportToPDF}
          className="text-red-600 cursor-pointer text-2xl hover:text-red-700"
        />
        <FaPrint
          onClick={printReport}
          className="text-blue-600 cursor-pointer text-2xl hover:text-blue-700"
        />
      </div>
    </div>
  );
};

export default ReportConsolidate;
