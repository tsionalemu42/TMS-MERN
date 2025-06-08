// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";

// import { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// // Importing Components
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Menu from "./components/Menu";
// import Dashboard from "./components/Dashboard";

// // Importing Pages
// import Logout from "./pages/LoginPage/Logout";
// import Login from "./pages/LoginPage/Login";
// import Register from "./pages/LoginPage/Register";
// import ModulePage from "./pages/ModulePage";
// import OrganizationPage from "./pages/OrganizationPage";
// import TraineeAllPage from "./pages/TraineeAllPage";
// import RolePage from "./pages/RolePage";
// import TrainerPage from "./pages/TrainerPage";
// import TrainingCenterPage from "./pages/TrainingManagementPage";
// import RequestPage from "./pages/RequestPage";
// import SchedulePage from "./pages/SchedulePage";
// import EnrollmentPage from "./pages/EnrollmentPage";
// import FormatPage from "./pages/FormatPage";

// import ConsolidateYearPage from "./pages/reports/ConsolidateYearPage";
// import ScheduleReportPage from "./pages/reports/ScheduleReportPage";
// import CertificateViewPage from "./pages/CertificateViewPage";

// // import ConsolidateYearPage from "./pages/Report/ConsolidateYearPage";
// // import ScheduleReportPage from "./pages/Report/ScheduleReportPage";
// import ConsolidateYearByPBPage from "./pages/reports/ConsolidateYearByPBPage";
// import TrainedListPage from "./pages/reports/TrainedListPage";

// import TrainingsReport from "./pages/reports/TrainingsReport";
// import ConsolidatedReport from "./pages/reports/ConsolidatedReport";
// import DetailedConsolidatedReport from "./pages/reports/DetailedConsolidatedReport";
// import CheckSelector from "./pages/reports/CheckSelector";

// import HomePage from "./pages/HomePage";
// import CertificateApprovalPage from "./pages/CertificateApprovePage";

// const App = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(() => {
//     return !!sessionStorage.getItem("user"); // Check if user is logged in
//   });

//   useEffect(() => {
//     const handleStorageChange = () => {
//       setIsAuthenticated(!!sessionStorage.getItem("user"));
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   return (
//     <Router>
//       {isAuthenticated && <Header setIsAuthenticated={setIsAuthenticated} />}
//       <div className="d-flex flex-column min-vh-100">
//         {/* Body */}
//         <div className="d-flex flex-grow-1">
//           {/* Sidebar (Visible Only After Login) */}
//           {isAuthenticated && <Menu />}

//           {/* Main Content */}
//           <div
//             className="flex-grow-1 p-4"
//             style={{
//               marginLeft: isAuthenticated ? "240px" : "0px",
//               backgroundColor: "#f0f4f8",
//               minHeight: "100%",
//               borderTop: "1px solid #dee2e6",
//               borderBottom: "1px solid #dee2e6",
//             }}
//           >
//             <Routes>
//               {/* Authentication Routes */}
//               <Route
//                 path="/login"
//                 element={<Login setIsAuthenticated={setIsAuthenticated} />}
//               />
//               <Route path="/register" element={<Register />} />

//               {/* Default Route - Redirect after login */}

//               {/* <Route path="/" element={isAuthenticated ? <HomePage />} /> : <Navigate to="/login" />} /> 
//               <Route path="/" element={isAuthenticated ? <Navigate to="/Dashboard" /> : <Navigate to="/login" />} />*/}

//               <Route
//                 path="/"
//                 element={
//                   isAuthenticated ? <HomePage /> : <Navigate to="/login" />
//                 }
//               />
//               {/* <Route path="/" element={isAuthenticated ? <Navigate to="/HomePage" /> : <Navigate to="/login" />} /> */}

//               {/* Protected Routes */}
//               {/* <Route path="/menu" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} /> */}

//               <Route
//                 path="/dashboard"
//                 element={
//                   isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
//                 }
//               />
//               <Route
//                 path="/modules"
//                 element={
//                   isAuthenticated ? <ModulePage /> : <Navigate to="/login" />
//                 }
//               />
//               <Route
//                 path="/organizations"
//                 element={
//                   isAuthenticated ? (
//                     <OrganizationPage />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//               <Route
//                 path="/trainees"
//                 element={
//                   isAuthenticated ? (
//                     <TraineeAllPage />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//               <Route
//                 path="/roles"
//                 element={
//                   isAuthenticated ? <RolePage /> : <Navigate to="/login" />
//                 }
//               />
//               <Route
//                 path="/trainers"
//                 element={
//                   isAuthenticated ? <TrainerPage /> : <Navigate to="/login" />
//                 }
//               />
//               <Route
//                 path="/trainingCenters"
//                 element={
//                   isAuthenticated ? (
//                     <TrainingCenterPage />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//               <Route
//                 path="/requests"
//                 element={
//                   isAuthenticated ? <RequestPage /> : <Navigate to="/login" />
//                 }
//               />
//               <Route
//                 path="/schedules"
//                 element={
//                   isAuthenticated ? <SchedulePage /> : <Navigate to="/login" />
//                 }
//               />
//               <Route
//                 path="/enrollments/:scheduleId"
//                 element={
//                   isAuthenticated ? (
//                     <EnrollmentPage />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//               <Route
//                 path="/formats/:scheduleId"
//                 element={
//                   isAuthenticated ? <FormatPage /> : <Navigate to="/login" />
//                 }
//               />

//               <Route path="/reportconsolidate" element={isAuthenticated ? <ConsolidateYearPage /> : <Navigate to="/login" />} />
//               <Route path="/reportschedule" element={isAuthenticated ? <ScheduleReportPage /> : <Navigate to="/login" />} /> 
//               <Route path="/reporttrained" element={isAuthenticated ? <TrainedListPage /> : <Navigate to="/login" />} />
//               <Route path="/ReportConsolidatePB" element={isAuthenticated ? <ConsolidateYearByPBPage /> : <Navigate to="/login" />} />

//               <Route
//                 path="/reports/trainingsReport"
//                 element={
//                   isAuthenticated ? (
//                     <TrainingsReport />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//               <Route
//                 path="/reports/consolidatedReport"
//                 element={
//                   isAuthenticated ? (
//                     <ConsolidatedReport />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />

//               <Route
//                 path="/reports/detailedConsolidatedReport"
//                 element={
//                   isAuthenticated ? (
//                     <DetailedConsolidatedReport />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />

//               <Route
//                 path="/reports/checkSelector"
//                 element={
//                   isAuthenticated ? <CheckSelector /> : <Navigate to="/login" />
//                 }
//               />

//               <Route
//                 path="/logout"
//                 element={<Logout setIsAuthenticated={setIsAuthenticated} />}
//               />

//               {/* Catch-all Route */}
//               <Route
//                 path="*"
//                 element={<Navigate to={isAuthenticated ? "/" : "/login"} />}
//               />
//               <Route
//                 path="/certificates"
//                 element={
//                   isAuthenticated ? (
//                     <CertificateViewPage />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//               <Route
//                 path="/certificatesapproval"
//                 element={
//                   isAuthenticated ? (
//                     <CertificateApprovalPage />
//                   ) : (
//                     <Navigate to="/login" />
//                   )
//                 }
//               />
//             </Routes>
//           </div>
//         </div>

//         {/* Footer */}
//         {isAuthenticated && <Footer />}
//       </div>
//     </Router>
//   );
// };

// export default App;
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Import Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

// Import Pages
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

import ConsolidateYearPage from "./pages/reports/ConsolidateYearPage";
import ScheduleReportPage from "./pages/reports/ScheduleReportPage";
import CertificateViewPage from "./pages/CertificateViewPage";

import ConsolidateYearByPBPage from "./pages/reports/ConsolidateYearByPBPage";
import TrainedListPage from "./pages/reports/TrainedListPage";
import TrainingsReport from "./pages/reports/TrainingsReport";
import ConsolidatedReport from "./pages/reports/ConsolidatedReport";
import DetailedConsolidatedReport from "./pages/reports/DetailedConsolidatedReport";
import CheckSelector from "./pages/reports/CheckSelector";
import HomePage from "./pages/HomePage";
import CertificateApprovalPage from "./pages/CertificateApprovePage";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!sessionStorage.getItem("user");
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
        <div className="d-flex flex-grow-1">
          {isAuthenticated && <Menu />}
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
              {/* Auth Routes */}
              <Route
                path="/login"
                element={<Login setIsAuthenticated={setIsAuthenticated} />}
              />
              <Route path="/register" element={<Register />} />
              <Route
                path="/logout"
                element={<Logout setIsAuthenticated={setIsAuthenticated} />}
              />

              {/* Redirect root based on auth */}
              <Route
                path="/"
                element={
                  isAuthenticated ? <HomePage /> : <Navigate to="/login" />
                }
              />

              {/* Protected Routes */}
          
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />



              <Route
                path="/modules"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <ModulePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizations"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <OrganizationPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trainees"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <TraineeAllPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/roles"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <RolePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trainers"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <TrainerPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trainingCenters"
                element={
                  <ProtectedRoute allowedRoles={["admin", "trainer"]}>
                    <TrainingCenterPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/requests"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <RequestPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/schedules"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <SchedulePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/enrollments/:scheduleId"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <EnrollmentPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/formats/:scheduleId"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <FormatPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reportconsolidate"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <ConsolidateYearPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reportschedule"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <ScheduleReportPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reporttrained"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <TrainedListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ReportConsolidatePB"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <ConsolidateYearByPBPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reports/trainingsReport"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <TrainingsReport />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reports/consolidatedReport"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <ConsolidatedReport />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reports/detailedConsolidatedReport"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <DetailedConsolidatedReport />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/reports/checkSelector"
                element={
                  <ProtectedRoute allowedRoles={["admin", "user", "trainer", "trainee"]}>
                    <CheckSelector />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/certificates"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <CertificateViewPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/certificatesapproval"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <CertificateApprovalPage />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all */}
              <Route
                path="*"
                element={<Navigate to={isAuthenticated ? "/" : "/login"} />}
              />
            </Routes>
          </div>
        </div>
        {isAuthenticated && <Footer />}
      </div>
    </Router>
  );
};

export default App;
