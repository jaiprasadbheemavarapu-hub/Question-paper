import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);

  /* -------- STATIC DATA (DEMO) -------- */
  useEffect(() => {
    const staticCourses = [
      {
        id: 1,
        courseName: "Data Structures",
        courseCode: "CS201",
        branch: "CSE",
        year: "II",
        semester: "I",
        courseType: "Theory",
      },
      {
        id: 2,
        courseName: "Database Management Systems",
        courseCode: "CS301",
        branch: "IT",
        year: "II",
        semester: "II",
        courseType: "Theory",
      },
      {
        id: 3,
        courseName: "Machine Learning",
        courseCode: "CS401",
        branch: "CSE-AIML",
        year: "III",
        semester: "I",
        courseType: "Theory",
      },
    ];

    setCourses(staticCourses);
  }, []);

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">My Courses</h2>

        <div className="course-grid">
          {courses.length === 0 ? (
            <div className="empty">No courses mapped</div>
          ) : (
            courses.map((c) => (
              <div key={c.id} className="card course-card">
                <h3>{c.courseName}</h3>

                <p>
                  <strong>Code:</strong> {c.courseCode}
                </p>

                <p>
                  <strong>Branch:</strong> {c.branch}
                </p>

                <p>
                  <strong>Year / Sem:</strong> {c.year}/{c.semester}
                </p>

                <p>
                  <strong>Type:</strong> {c.courseType}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
    </MainLayout>
  );
};

export default MyCourses;
