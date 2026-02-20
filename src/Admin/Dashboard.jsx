import React from "react";
import MainLayout from "../Components/MainLayout";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";

const programData = [
  { name: "B.Tech", value: 90 },
  { name: "M.Tech", value: 70 },
  { name: "MBA", value: 60 },
];

const courseData = [
  { name: "DSA", value: 85 },
  { name: "Python", value: 78 },
  { name: "DBMS", value: 72 },
];

const AdminDashboard = () => {
  const programs = JSON.parse(localStorage.getItem("programs")) || [];
  const branches = JSON.parse(localStorage.getItem("branches")) || [];
  const courses = JSON.parse(localStorage.getItem("courses")) || [];
  const qpHistory = JSON.parse(localStorage.getItem("qpHistory")) || [];

  return (
    <MainLayout>
      <div className="cards">
        <div className="card"><p>Total Programs</p><h2>{programs.length}</h2></div>
        <div className="card"><p>Total Branches</p><h2>{branches.length}</h2></div>
        <div className="card"><p>Total Courses</p><h2>{courses.length}</h2></div>
        <div className="card highlight"><p>Generated QPs</p><h2>{qpHistory.length}</h2></div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <h3>Top Performing Programs</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={programData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Top Performing Courses</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={courseData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </MainLayout>
  );
};

export default AdminDashboard;
