// import React, { useMemo, useState, useEffect } from 'react';
// import { useTable, usePagination, useSortBy, useFilters } from 'react-table';
// import axios from 'axios';

// const TrainedListTable = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [pageCount, setPageCount] = useState(0);

//   const fetchData = async ({ pageIndex, pageSize, sortBy, filters }) => {
//     setLoading(true);
//     try {
//       const response = await axios.get('/api/reports/trained-list', {
//         params: {
//           page: pageIndex + 1, // API expects 1-based page index
//           limit: pageSize,
//           sortBy: JSON.stringify(sortBy),
//           filters: JSON.stringify(filters),
//         },
//       });
//       setData(response.data.data);
//       setPageCount(Math.ceil(response.data.totalCount / pageSize));
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData({ pageIndex: 0, pageSize: 10, sortBy: [], filters: [] });
//   }, []);

//   const columns = useMemo(
//     () => [
//       {
//         Header: 'No',
//         accessor: 'No',
//         disableFilters: true,
//       },
//       {
//         Header: 'Organization',
//         accessor: 'Organization',
//       },
//       {
//         Header: 'Responsibility',
//         accessor: 'Responsibility',
//       },
//       {
//         Header: 'Role',
//         accessor: 'Role',
//       },
//       {
//         Header: 'Trainee Full Name',
//         accessor: 'TraineeFullName',
//       },
//       {
//         Header: 'Gender',
//         accessor: 'Gender',
//       },
//       {
//         Header: 'Schedule Date',
//         accessor: 'ScheduleDate',
//       },
//       {
//         Header: 'Phone',
//         accessor: 'Phone',
//       },
//     ],
//     []
//   );

//   const {
//     getTableProps,
//     getTableBodyProps,
//     headerGroups,
//     rows,
//     prepareRow,
//     state: { pageIndex, pageSize, sortBy, filters },
//     canPreviousPage,
//     canNextPage,
//     previousPage,
//     nextPage,
//     setPageSize,
//     setFilter,
//     toggleSortBy,
//   } = useTable(
//     {
//       columns,
//       data,
//       initialState: { pageIndex: 0, pageSize: 10 },
//       manualPagination: true,
//       pageCount,
//       autoResetSortBy: false,
//       autoResetFilters: false,
//     },
//     useFilters,
//     useSortBy,
//     usePagination
//   );

//   useEffect(() => {
//     fetchData({ pageIndex, pageSize, sortBy, filters });
//   }, [pageIndex, pageSize, sortBy, filters]);

//   return (
//     <div className="bg-white shadow-md rounded-lg p-4">
//       <table {...getTableProps()} className="w-full border-collapse">
//         <thead>
//           {headerGroups.map((headerGroup) => (
//             <tr {...headerGroup.getHeaderGroupProps()} className="bg-gray-200 text-gray-700">
//               {headerGroup.headers.map((column) => (
//                 <th
//                   {...column.getHeaderProps(column.getSortByToggleProps())}
//                   className="p-2 cursor-pointer"
//                 >
//                   {column.render('Header')}
//                   {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}
//                   {column.canFilter ? (
//                     <div>
//                       <input
//                         value={filters.find((filter) => filter.id === column.id)?.value || ''}
//                         onChange={(e) => {
//                           setFilter(column.id, e.target.value || undefined);
//                         }}
//                         placeholder={`Filter ${column.id}`}
//                         className="border p-1"
//                       />
//                     </div>
//                   ) : null}
//                 </th>
//               ))}
//             </tr>
//           ))}
//         </thead>
//         <tbody {...getTableBodyProps()}>
//           {loading ? (
//             <tr>
//               <td colSpan={columns.length} className="text-center p-4">
//                 Loading...
//               </td>
//             </tr>
//           ) : rows.length > 0 ? (
//             rows.map((row) => {
//               prepareRow(row);
//               return (
//                 <tr {...row.getRowProps()} className="hover:bg-gray-100 border-b">
//                   {row.cells.map((cell) => (
//                     <td {...cell.getCellProps()} className="p-2">
//                       {cell.render('Cell')}
//                     </td>
//                   ))}
//                 </tr>
//               );
//             })
//           ) : (
//             <tr>
//               <td colSpan={columns.length} className="text-center p-4">
//                 No records found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//       <div className="mt-4 flex justify-between items-center">
//         <div>
//           <button
//             onClick={() => previousPage()}
//             disabled={!canPreviousPage}
//             className="px-4 py-2 bg-blue-500 text-black rounded"
//           >
//             {'<'}
//           </button>
//           <button
//             onClick={() => nextPage()}
//             disabled={!canNextPage}
//             className="px-4 py-2 bg-blue-500 text-black rounded"
//           >
//             {'>'}
//           </button>
//         </div>
//         <div>
//           <span>
//             Page{' '}
//             <strong>
//               {pageIndex + 1} of {pageCount}
//             </strong>{' '}
//             | Go to page:{' '}
//             <input
//               type="number"
//               defaultValue={pageIndex + 1}
//               onChange={(e) => {
//                 const page = e.target.value ? Number(e.target.value) - 1 : 0;
//                 previousPage(page);
//               }}
//               className="w-16 p-1 border rounded"
//             />
//           </span>
//         </div>
//         <div>
//           <select
//             value={pageSize}
//             onChange={(e) => {
//               setPageSize(Number(e.target.value));
//             }}
//             className="p-2 border rounded"
//           >
//             {[10, 20, 30, 40, 50].map((size) => (
//               <option key={size} value={size}>
//                 Show {size}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TrainedListTable;

import React, { useMemo, useState, useEffect } from 'react';
import { useTable, usePagination, useSortBy, useFilters } from 'react-table';
import axios from 'axios';
import { FaFilePdf, FaPrint } from 'react-icons/fa'; // Import icons
import { jsPDF } from 'jspdf'; // Import jsPDF for PDF generation

const TrainedListTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageCount, setPageCount] = useState(0);

  const fetchData = async ({ pageIndex, pageSize, sortBy, filters }) => {
    setLoading(true);
    try {
      const response = await axios.get('/api/reports/trained-list', {
        params: {
          page: pageIndex + 1, // API expects 1-based page index
          limit: pageSize,
          sortBy: JSON.stringify(sortBy),
          filters: JSON.stringify(filters),
        },
      });
      setData(response.data.data);
      setPageCount(Math.ceil(response.data.totalCount / pageSize));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData({ pageIndex: 0, pageSize: 10, sortBy: [], filters: [] });
  }, []);

  const columns = useMemo(
    () => [
      { Header: 'No', accessor: 'No', disableFilters: true },
      { Header: 'Organization', accessor: 'Organization' },
      { Header: 'Responsibility', accessor: 'Responsibility' },
      { Header: 'Role', accessor: 'Role' },
      { Header: 'Trainee Full Name', accessor: 'TraineeFullName' },
      { Header: 'Gender', accessor: 'Gender' },
      { Header: 'Schedule Date', accessor: 'ScheduleDate' },
      { Header: 'Phone', accessor: 'Phone' },
    ],
    []
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    state: { pageIndex, pageSize, sortBy, filters },
    canPreviousPage,
    canNextPage,
    previousPage,
    nextPage,
    setPageSize,
    setFilter,
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 10 },
      manualPagination: true,
      pageCount,
      autoResetSortBy: false,
      autoResetFilters: false,
    },
    useFilters,
    useSortBy,
    usePagination
  );

  useEffect(() => {
    fetchData({ pageIndex, pageSize, sortBy, filters });
  }, [pageIndex, pageSize, sortBy, filters]);

  // Export to PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({
      head: [columns.map((col) => col.Header)],
      body: rows.map((row) => row.cells.map((cell) => cell.value)),
    });
    doc.save('report.pdf');
  };

  // Print the table
  const printTable = () => {
    const printWindow = window.open('', '', 'height=800,width=1000');
    printWindow.document.write('<html><head><title>Table Print</title></head><body>');
    printWindow.document.write('<table border="1">');
    printWindow.document.write('<thead><tr>');
    columns.forEach((col) => {
      printWindow.document.write(`<th>${col.Header}</th>`);
    });
    printWindow.document.write('</tr></thead><tbody>');
    rows.forEach((row) => {
      printWindow.document.write('<tr>');
      row.cells.forEach((cell) => {
        printWindow.document.write(`<td>${cell.value}</td>`);
      });
      printWindow.document.write('</tr>');
    });
    printWindow.document.write('</tbody></table>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <div className="flex justify-end mb-4">
        {/* PDF and Print icons */}
        <button
          onClick={exportPDF}
          className="px-2 py-2 bg-red-500 text-black rounded mr-2"
        >
          <FaFilePdf className="inline-block mr-2" />
          Export PDF
        </button>
        <button
          onClick={printTable}
          className="px-2 py-2 bg-blue-500 text-black rounded"
        >
          <FaPrint className="inline-block mr-2" />
          Print Table
        </button>
      </div>

      <table {...getTableProps()} className="w-full border-collapse">
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()} className="bg-gray-200 text-gray-700">
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="p-2 cursor-pointer"
                >
                  {column.render('Header')}
                  {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}
                  {column.canFilter ? (
                    <div>
                      <input
                        value={filters.find((filter) => filter.id === column.id)?.value || ''}
                        onChange={(e) => {
                          setFilter(column.id, e.target.value || undefined);
                        }}
                        placeholder={`Filter ${column.id}`}
                        className="border p-1"
                      />
                    </div>
                  ) : null}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="text-center p-4">
                Loading...
              </td>
            </tr>
          ) : rows.length > 0 ? (
            rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} className="hover:bg-gray-100 border-b">
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()} className="p-2">
                      {cell.render('Cell')}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center p-4">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination controls */}
      <div className="mt-4 flex justify-between items-center">
        <div>
          <button
            onClick={() => previousPage()}
            disabled={!canPreviousPage}
            className="px-4 py-2 bg-blue-500 text-black rounded"
          >
            {'<'}
          </button>
          <button
            onClick={() => nextPage()}
            disabled={!canNextPage}
            className="px-4 py-2 bg-blue-500 text-black rounded"
          >
            {'>'}
          </button>
        </div>
        <div>
          <span>
            Page{' '}
            <strong>
              {pageIndex + 1} of {pageCount}
            </strong>{' '}
            | Go to page:{' '}
            <input
              type="number"
              defaultValue={pageIndex + 1}
              onChange={(e) => {
                const page = e.target.value ? Number(e.target.value) - 1 : 0;
                previousPage(page);
              }}
              className="w-16 p-1 border rounded"
            />
          </span>
        </div>
        <div>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
            }}
            className="p-2 border rounded"
          >
            {[10, 20, 30, 40, 50].map((size) => (
              <option key={size} value={size}>
                Show {size}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default TrainedListTable;
