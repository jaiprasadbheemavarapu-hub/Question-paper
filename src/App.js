import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Toast */
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/* Auth */
import Login from "./Auth/LoginPage";
import ProtectedRoute from "./Auth/ProtectedRoute";

/* Dashboards */
import AdminDashboard from "./Admin/Dashboard";
import FacultyDashboard from "./Faculty/Dashboard";

/* Admin Pages */
import Program from "./Admin/Program";
import Branch from "./Admin/Branch";
import Regulation from "./Admin/Regulation";
import Course from "./Admin/Course";
import Faculty from "./Admin/Faculty";
import QPGenerator from "./Admin/QPGenerator";
import QPHistory from "./Admin/QPHistory";

/* Faculty Pages */
import MyCourses from "./Faculty/MyCourses";
import CourseOutcomes from "./Faculty/QuestionBank";
import ChangePassword from "./Faculty/ChangePassword";

/* Styles */
import "./App.css";
import "./Utils/Localstorage";

function App() {
  return (
    <BrowserRouter>
      {/* 🔔 Toast Messages */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />

      <Routes>
        {/* ================= LOGIN ================= */}
        <Route path="/" element={<Login />} />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/programs"
          element={
            <ProtectedRoute role="admin">
              <Program />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/branches"
          element={
            <ProtectedRoute role="admin">
              <Branch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/regulations"
          element={
            <ProtectedRoute role="admin">
              <Regulation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/courses"
          element={
            <ProtectedRoute role="admin">
              <Course />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/faculty"
          element={
            <ProtectedRoute role="admin">
              <Faculty />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/qp-generation"
          element={
            <ProtectedRoute role="admin">
              <QPGenerator />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/qp-history"
          element={
            <ProtectedRoute role="admin">
              <QPHistory />
            </ProtectedRoute>
          }
        />

        {/* ================= FACULTY ================= */}
        <Route
          path="/faculty/dashboard"
          element={
            <ProtectedRoute role="faculty">
              <FacultyDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/faculty/my-courses"
          element={
            <ProtectedRoute role="faculty">
              <MyCourses />
            </ProtectedRoute>
          }
        />

        <Route
          path="/faculty/questions"
          element={
            <ProtectedRoute role="faculty">
              <CourseOutcomes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/faculty/change-password"
          element={
            <ProtectedRoute role="faculty">
              <ChangePassword />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
