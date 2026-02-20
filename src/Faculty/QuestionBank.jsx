import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const CourseOutcomes = () => {
  const [outcomes, setOutcomes] = useState([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);

  /* -------- LOAD FROM STORAGE -------- */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("courseOutcomes")) || [];
    setOutcomes(stored);
  }, []);

  /* -------- SAVE TO STORAGE -------- */
  useEffect(() => {
    localStorage.setItem("courseOutcomes", JSON.stringify(outcomes));
  }, [outcomes]);

  /* -------- ADD CO -------- */
  const addCO = () => {
    if (!text) {
      alert("Course Outcome text required");
      return;
    }

    const newCO = {
      id: Date.now(),
      text,
      fileName: file ? file.name : null,
      status: "Active",
      createdAt: new Date().toLocaleString(),
    };

    setOutcomes([...outcomes, newCO]);
    setText("");
    setFile(null);
  };

  /* -------- TOGGLE STATUS -------- */
  const toggleStatus = (id) => {
    setOutcomes(
      outcomes.map((o) =>
        o.id === id
          ? { ...o, status: o.status === "Active" ? "Inactive" : "Active" }
          : o
      )
    );
  };

  /* -------- DELETE -------- */
  const deleteCO = (id) => {
    if (window.confirm("Delete this Course Outcome?")) {
      setOutcomes(outcomes.filter((o) => o.id !== id));
    }
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Course Outcomes</h2>

        {/* -------- FORM -------- */}
        <div className="card form-grid">
          <input
            placeholder="Enter Course Outcome (e.g., Apply DSA concepts)"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="full-width"
          />

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files[0])}
            className="full-width"
          />

          <button className="primary-btn full-width" onClick={addCO}>
            Add Course Outcome
          </button>
        </div>

        {/* -------- TABLE -------- */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Outcome</th>
                <th>File</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {outcomes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty">
                    No Course Outcomes Added
                  </td>
                </tr>
              ) : (
                outcomes.map((o, i) => (
                  <tr key={o.id}>
                    <td>{i + 1}</td>
                    <td>{o.text}</td>
                    <td>{o.fileName || "-"}</td>

                    <td>
                      <span
                        className={`status ${
                          o.status === "Active" ? "active" : "inactive"
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>

                    <td>{o.createdAt}</td>

                    <td className="actions">
                      <button
                        className="link-btn"
                        onClick={() => toggleStatus(o.id)}
                      >
                        {o.status === "Active" ? "Deactivate" : "Activate"}
                      </button>

                      <button
                        className="danger-btn"
                        onClick={() => deleteCO(o.id)}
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

export default CourseOutcomes;
