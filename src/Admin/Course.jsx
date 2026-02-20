import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const Course = () => {
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
  const [regulations, setRegulations] = useState([]);

  const [form, setForm] = useState({
    courseName: "",
    courseCode: "",
    branch: "",
    regulation: "",
    year: "",
    semester: "",
    courseType: "",
    electiveType: "",
    credits: "",
  });

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    const storedBranches = JSON.parse(localStorage.getItem("branches")) || [];
    const storedRegulations =
      JSON.parse(localStorage.getItem("regulations")) || [];

    setCourses(storedCourses);
    setBranches(storedBranches.filter((b) => b.status === "Active"));
    setRegulations(storedRegulations.filter((r) => r.status === "Active"));
  }, []);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addCourse = () => {
    for (let key in form) {
      if (!form[key]) {
        alert("All fields are required");
        return;
      }
    }

    setCourses([
      ...courses,
      {
        id: Date.now(),
        ...form,
        status: "Active",
      },
    ]);

    setForm({
      courseName: "",
      courseCode: "",
      branch: "",
      regulation: "",
      year: "",
      semester: "",
      courseType: "",
      electiveType: "",
      credits: "",
    });
  };

  const toggleStatus = (id) => {
    setCourses(
      courses.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" }
          : c
      )
    );
  };

  const deleteCourse = (id) => {
    if (window.confirm("Delete this course?")) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Course Management</h2>

        {/* Course Form */}
        <div className="card form-grid">
          <input
            name="courseName"
            placeholder="Course Name"
            value={form.courseName}
            onChange={handleChange}
          />

          <input
            name="courseCode"
            placeholder="Course Code"
            value={form.courseCode}
            onChange={handleChange}
          />

          <select name="branch" value={form.branch} onChange={handleChange}>
            <option value="">Select Branch</option>
            {branches.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>

          <select
            name="regulation"
            value={form.regulation}
            onChange={handleChange}
          >
            <option value="">Select Regulation</option>
            {regulations.map((r) => (
              <option key={r.id} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>

          <select name="year" value={form.year} onChange={handleChange}>
            <option value="">Year</option>
            <option>I</option>
            <option>II</option>
            <option>III</option>
            <option>IV</option>
          </select>

          <select
            name="semester"
            value={form.semester}
            onChange={handleChange}
          >
            <option value="">Semester</option>
            <option>I</option>
            <option>II</option>
          </select>

          <select
            name="courseType"
            value={form.courseType}
            onChange={handleChange}
          >
            <option value="">Course Type</option>
            <option>Theory</option>
            <option>Lab</option>
            <option>Project</option>
          </select>

          <select
            name="electiveType"
            value={form.electiveType}
            onChange={handleChange}
          >
            <option value="">Elective Type</option>
            <option>Core</option>
            <option>Professional Elective</option>
            <option>Open Elective</option>
          </select>

          <input
            name="credits"
            placeholder="Credits"
            value={form.credits}
            onChange={handleChange}
          />

          <button className="primary-btn full-width" onClick={addCourse}>
            Add Course
          </button>
        </div>

        {/* Course Table */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Code</th>
                <th>Name</th>
                <th>Branch</th>
                <th>Regulation</th>
                <th>Year/Sem</th>
                <th>Type</th>
                <th>Elective</th>
                <th>Credits</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="11" className="empty">
                    No Courses Found
                  </td>
                </tr>
              ) : (
                courses.map((c, i) => (
                  <tr key={c.id}>
                    <td>{i + 1}</td>
                    <td>{c.courseCode}</td>
                    <td>{c.courseName}</td>
                    <td>{c.branch}</td>
                    <td>{c.regulation}</td>
                    <td>
                      {c.year}/{c.semester}
                    </td>
                    <td>{c.courseType}</td>
                    <td>{c.electiveType}</td>
                    <td>{c.credits}</td>
                    <td>
                      <span
                        className={
                          c.status === "Active"
                            ? "status active"
                            : "status inactive"
                        }
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="link-btn"
                        onClick={() => toggleStatus(c.id)}
                      >
                        {c.status === "Active" ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        className="danger-btn"
                        onClick={() => deleteCourse(c.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </MainLayout>
  );
};

export default Course;
