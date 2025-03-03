// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// import Menu from "./components/Menu";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Dashboard from "./components/Dashboard";
// import ModulePage from "./pages/ModulePage";
// import OrganizationPage from "./pages/OrganizationPage";
// import TraineeAllPage from "./pages/TraineeAllPage";
// import RolePage from "./pages/RolePage";
// import TrainerPage from "./pages/TrainerPage";
// import TrainingCenterPage from "./pages/TrainingManagementPage";
// import RequestPage from "./pages/RequestPage";
// import SchedulePage from "./pages/SchedulePage";
// import EnrollmentPage from "./pages/EnrollmentPage";
// import Formatpage from "./pages/FormatPage";
// import ConsolidateYearPage from "./pages/Report/ConsolidateYearPage";
// import ScheduleReportPage from "./pages/Report/ScheduleReportPage";
// import Login from "./pages/LoginPage/Login";
// import Register from "./pages/LoginPage/Register";


// const App = () => {
//   return (
//     <Router>
//       <div className="d-flex flex-column min-vh-100">
//         {/* Header */}
//         <Header />

//         {/* Body */}
//         <div className="d-flex flex-grow-1">
//           {/* Sidebar */}
//           <Menu />

//           {/* Main Content */}
//           <div
//             className="flex-grow-1 p-4"
//             style={{
//               marginLeft: "240px", // Matches the width of the sidebar
//               backgroundColor: "#f0f4f8", // Light blue-gray for a fresh and modern look
//               minHeight: "100%", // Ensures it stretches to full height
//               borderTop: "1px solid #dee2e6", // Subtle separation line
//               borderBottom: "1px solid #dee2e6",
//             }}
//           >
//             <Routes>
//               <Route path="/" element={<Dashboard />} />
//               <Route path="/modules" element={<ModulePage />} />
//               <Route path="/organizations" element={<OrganizationPage />} />
//               <Route path="/trainees" element={<TraineeAllPage />} />
//               <Route path="/roles" element={<RolePage />} />
//               <Route path="/trainers" element={<TrainerPage />} />
//               <Route path="/trainingCenters" element={<TrainingCenterPage />} />
//               <Route path="/requests" element={<RequestPage />} />
//               <Route path="/schedules" element={<SchedulePage />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route
//                 path="/enrollments/:scheduleId"
//                 element={<EnrollmentPage />}
//               />
//               <Route
//                 path="/formats/:scheduleId"
//                 element={<Formatpage />}
//               ></Route>
//               <Route
//                 path="/reportconsolidate"
//                 element={<ConsolidateYearPage />}
//               ></Route>
//               <Route
//                 path="/reportschedule"
//                 element={<ScheduleReportPage />}
//               ></Route>
//             </Routes>
//           </div>
//         </div>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </Router>
//   );
// };

// export default App;


//import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// import Menu from "./components/Menu";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Dashboard from "./components/Dashboard";
// import ModulePage from "./pages/ModulePage";
// import OrganizationPage from "./pages/OrganizationPage";
// import TraineeAllPage from "./pages/TraineeAllPage";
// import RolePage from "./pages/RolePage";
// import TrainerPage from "./pages/TrainerPage";
// import TrainingCenterPage from "./pages/TrainingManagementPage";
// import RequestPage from "./pages/RequestPage";
// import SchedulePage from "./pages/SchedulePage";
// import EnrollmentPage from "./pages/EnrollmentPage";
// import Formatpage from "./pages/FormatPage";
// import ConsolidateYearPage from "./pages/Report/ConsolidateYearPage";
// import ScheduleReportPage from "./pages/Report/ScheduleReportPage";
// import Login from "./pages/LoginPage/Login";
// import Register from "./pages/LoginPage/Register";


// const App = () => {
//   return (
//     <Router>
//       <div className="d-flex flex-column min-vh-100">
//         {/* Header */}
//         <Header />

//         {/* Body */}
//         <div className="d-flex flex-grow-1">
//           {/* Sidebar */}
//           <Menu />

//           {/* Main Content */}
//           <div
//             className="flex-grow-1 p-4"
//             style={{
//               marginLeft: "240px", // Matches the width of the sidebar
//               backgroundColor: "#f0f4f8", // Light blue-gray for a fresh and modern look
//               minHeight: "100%", // Ensures it stretches to full height
//               borderTop: "1px solid #dee2e6", // Subtle separation line
//               borderBottom: "1px solid #dee2e6",
//             }}
//           >
//             <Routes>
//               <Route path="/" element={<Dashboard />} />
//               <Route path="/modules" element={<ModulePage />} />
//               <Route path="/organizations" element={<OrganizationPage />} />
//               <Route path="/trainees" element={<TraineeAllPage />} />
//               <Route path="/roles" element={<RolePage />} />
//               <Route path="/trainers" element={<TrainerPage />} />
//               <Route path="/trainingCenters" element={<TrainingCenterPage />} />
//               <Route path="/requests" element={<RequestPage />} />
//               <Route path="/schedules" element={<SchedulePage />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//               <Route
//                 path="/enrollments/:scheduleId"
//                 element={<EnrollmentPage />}
//               />
//               <Route
//                 path="/formats/:scheduleId"
//                 element={<Formatpage />}
//               ></Route>
//               <Route
//                 path="/reportconsolidate"
//                 element={<ConsolidateYearPage />}
//               ></Route>
//               <Route
//                 path="/reportschedule"
//                 element={<ScheduleReportPage />}
//               ></Route>
//             </Routes>
//           </div>
//         </div>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </Router>
//   );
// };

// export default App;





// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Login from "./pages/LoginPage/Login";
// //import Dashboard from "./components/Dashboard";
// import Menu from "./components/Menu";
// //import Reports from "./pages/Reports";
// import Header from "./components/Header";

// // const App = () => {
// //   const [isAuthenticated, setIsAuthenticated] = useState(false);

// //   useEffect(() => {
// //     // Check if user is authenticated (sessionStorage or token)
// //     const user = sessionStorage.getItem("user");
// //     setIsAuthenticated(!!user);
// //   }, []);

//   const App = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(() => {
//     return !!sessionStorage.getItem("user"); // Ensure state is initialized properly
//   });

//   return (
// //     <Router>
// //       {isAuthenticated && <Header />}  {/* Show header only if logged in */}
// //       <Routes>
// //         <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
// //         <Routes path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
// //         <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
// //         <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
// //         <Route path="*" element={<Navigate to="/login" />} />
// //         <Route 
// //   //        path="/reports" 
// // //          element={isAuthenticated ? <Reports /> : <Navigate to="/login" />} 
// //         />
// //       </Routes>
// <Router>
// {isAuthenticated && <Header setIsAuthenticated={setIsAuthenticated} />}
// <Routes>
//   {/* Ensure Login page is accessible */}
//   <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />

//   {/* Redirect '/' to dashboard if authenticated, else to login */}
//   <Route path="/" element={isAuthenticated ? <Navigate to="/menu" /> : <Navigate to="/login" />} />

//   {/* Dashboard route (only accessible if logged in)
//   <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} /> */}

//   {/* Dashboard route (only accessible if logged in)   */
//   <Route path="/menu" element={isAuthenticated ? <Menu /> : <Navigate to="/login" />} /> }

//   {/* Catch-all route to prevent broken navigation */}
//   <Route path="*" element={<Navigate to={isAuthenticated ? "/menu" : "/login"} />} />
// </Routes>
//     </Router>
//   );
// };

// export default App;


import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";


// Importing Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import Dashboard from "./components/Dashboard";

// Importing Pages
import Logout from "./pages/LoginPage/Logout";
import Login from "./pages/LoginPage/Login";
import Register from "./pages/LoginPage/Register";
import ModulePage from "./pages/ModulePage";
import OrganizationPage from "./pages/OrganizationPage";
import TraineeAllPage from "./pages/TraineeAllPage";
import RolePage from "./pages/RolePage";
import TrainerPage from "./pages/TrainerPage";
import TrainingCenterPage from "./pages/TrainingManagementPage";
import RequestPage from "./pages/RequestPage";
import SchedulePage from "./pages/SchedulePage";
import EnrollmentPage from "./pages/EnrollmentPage";
import FormatPage from "./pages/FormatPage";

// import ConsolidateYearPage from "./pages/Report/ConsolidateYearPage";
// import ScheduleReportPage from "./pages/Report/ScheduleReportPage";
// import ConsolidateYearByPBPage from "./pages/Report/ConsolidateYearByPBPage";
// import TrainedListPage from "./pages/Report/TrainedListPage"; 

import TrainingsReport from "./pages/reports/TrainingsReport"
import CheckSelector from "./pages/reports/CheckSelector"

import HomePage from "./pages/HomePage";


const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!sessionStorage.getItem("user"); // Check if user is logged in
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!sessionStorage.getItem("user"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      {isAuthenticated && <Header setIsAuthenticated={setIsAuthenticated} />}
      <div className="d-flex flex-column min-vh-100">
        
        {/* Body */}
        <div className="d-flex flex-grow-1">
          
          {/* Sidebar (Visible Only After Login) */}
          {isAuthenticated && <Menu />}

          {/* Main Content */}
          <div
            className="flex-grow-1 p-4"
            style={{
              marginLeft: isAuthenticated ? "240px" : "0px",
              backgroundColor: "#f0f4f8",
              minHeight: "100%",
              borderTop: "1px solid #dee2e6",
              borderBottom: "1px solid #dee2e6",
            }}
          >
            <Routes>

              {/* Authentication Routes */}
              <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
              <Route path="/register" element={<Register />} />

              {/* Default Route - Redirect after login */}

              {/* <Route path="/" element={isAuthenticated ? <HomePage />} /> : <Navigate to="/login" />} /> 
              <Route path="/" element={isAuthenticated ? <Navigate to="/Dashboard" /> : <Navigate to="/login" />} />*/}

              <Route path="/" element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />} />
              {/* <Route path="/" element={isAuthenticated ? <Navigate to="/HomePage" /> : <Navigate to="/login" />} /> */}


              {/* Protected Routes */}
              {/* <Route path="/menu" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} /> */}
              <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/modules" element={isAuthenticated ? <ModulePage /> : <Navigate to="/login" />} />
              <Route path="/organizations" element={isAuthenticated ? <OrganizationPage /> : <Navigate to="/login" />} />
              <Route path="/trainees" element={isAuthenticated ? <TraineeAllPage /> : <Navigate to="/login" />} />
              <Route path="/roles" element={isAuthenticated ? <RolePage /> : <Navigate to="/login" />} />
              <Route path="/trainers" element={isAuthenticated ? <TrainerPage /> : <Navigate to="/login" />} />
              <Route path="/trainingCenters" element={isAuthenticated ? <TrainingCenterPage /> : <Navigate to="/login" />} />
              <Route path="/requests" element={isAuthenticated ? <RequestPage /> : <Navigate to="/login" />} />
              <Route path="/schedules" element={isAuthenticated ? <SchedulePage /> : <Navigate to="/login" />} />
              <Route path="/enrollments/:scheduleId" element={isAuthenticated ? <EnrollmentPage /> : <Navigate to="/login" />} />
              <Route path="/formats/:scheduleId" element={isAuthenticated ? <FormatPage /> : <Navigate to="/login" />} />
              
              {/* <Route path="/reportconsolidate" element={isAuthenticated ? <ConsolidateYearPage /> : <Navigate to="/login" />} />
              <Route path="/reportschedule" element={isAuthenticated ? <ScheduleReportPage /> : <Navigate to="/login" />} /> 
              <Route path="/reporttrained" element={isAuthenticated ? <TrainedListPage /> : <Navigate to="/login" />} />
              <Route path="/ReportConsolidatePB" element={isAuthenticated ? <ConsolidateYearByPBPage /> : <Navigate to="/login" />} /> */}
              
              <Route path="/reports/trainingsReport" element={isAuthenticated ? <TrainingsReport /> : <Navigate to="/login" />} />
              <Route path="/reports/checkSelector" element={isAuthenticated ? <CheckSelector /> : <Navigate to="/login" />} />

              <Route path="/logout" element={<Logout setIsAuthenticated={setIsAuthenticated} />} />
              {/* Catch-all Route */}
              <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />


            </Routes>
          </div>
        </div>

        {/* Footer */}
        {isAuthenticated && <Footer />}
      </div>
    </Router>
  );
};

export default App;

