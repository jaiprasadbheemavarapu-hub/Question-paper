import React, { useEffect, useState } from "react";
import MainLayout from "../Components/MainLayout";

const FacultyDashboard = () => {
  const [myCourses, setMyCourses] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [myQuestions, setMyQuestions] = useState([]);
  const [qpCount, setQpCount] = useState(0);

  useEffect(() => {
    const faculty = JSON.parse(localStorage.getItem("loggedUser"));

    const mappings = JSON.parse(localStorage.getItem("facultyCourseMapping")) || [];
    const myMappedCourses = mappings.filter(m => m.facultyEmail === faculty?.email);

    setMyCourses(myMappedCourses);
    setPrograms([...new Set(myMappedCourses.map(c => c.program))]);

    const qb = JSON.parse(localStorage.getItem("questionBank")) || [];
    setMyQuestions(qb.filter(q => q.facultyEmail === faculty?.email));

    const qpHistory = JSON.parse(localStorage.getItem("qpHistory")) || [];
    setQpCount(
      qpHistory.filter(qp =>
        myMappedCourses.some(c => c.courseName === qp.course)
      ).length
    );
  }, []);

  return (
    <MainLayout>
      <h2 className="page-title">Faculty Dashboard</h2>
      <p className="subtitle">Quick overview and academic insights</p>

      <div className="cards">
        <div className="card"><p>My Courses</p><h2>{myCourses.length}</h2></div>
        <div className="card"><p>Programs</p><h2>{programs.length}</h2></div>
        <div className="card"><p>Questions Added</p><h2>{myQuestions.length}</h2></div>
        <div className="card highlight"><p>QPs Generated</p><h2>{qpCount}</h2></div>
      </div>
    </MainLayout>
  );
};

export default FacultyDashboard;
