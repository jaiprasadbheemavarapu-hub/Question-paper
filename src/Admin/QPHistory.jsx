import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const QPHistory = () => {
  const [history, setHistory] = useState([]);
  const [selectedQP, setSelectedQP] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("qpHistory")) || [];
    setHistory(stored);
  }, []);

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Question Paper History</h2>

        {/* History Table */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Course</th>
                <th>Assessment</th>
                <th>Date</th>
                <th>Total Marks</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty">
                    No Question Papers Generated
                  </td>
                </tr>
              ) : (
                history.map((qp, i) => (
                  <tr key={qp.id}>
                    <td>{i + 1}</td>
                    <td>{qp.course}</td>
                    <td>{qp.assessmentType}</td>
                    <td>{qp.date}</td>
                    <td>{qp.totalMarks}</td>
                    <td>
                      <button
                        className="link-btn"
                        onClick={() => setSelectedQP(qp)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* View Selected QP */}
        {selectedQP && (
          <div className="card qp-preview">
            <h3 className="qp-title">
              {selectedQP.assessmentType} – {selectedQP.course}
            </h3>

            <p className="qp-meta">
              Date: {selectedQP.date} | Total Marks:{" "}
              {selectedQP.totalMarks}
            </p>

            <hr />

            {selectedQP.questions.map((q, idx) => (
              <div key={q.id} className="question">
                <strong>Q{idx + 1}.</strong> {q.text}
                <div className="question-meta">
                  {q.unit} | {q.co} | {q.bloom} | {q.difficulty} —{" "}
                  {q.marks} Marks
                </div>
              </div>
            ))}

            <div className="qp-actions">
              <button className="primary-btn" onClick={() => window.print()}>
                Print
              </button>
              <button
                className="link-btn"
                onClick={() => setSelectedQP(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
    </MainLayout>
  );
};

export default QPHistory;
