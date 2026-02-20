import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const Program = () => {
  const [programName, setProgramName] = useState("");
  const [programs, setPrograms] = useState([]);

  // Load programs
  useEffect(() => {
    const storedPrograms = JSON.parse(localStorage.getItem("programs")) || [];
    setPrograms(storedPrograms);
  }, []);

  // Save programs
  useEffect(() => {
    localStorage.setItem("programs", JSON.stringify(programs));
  }, [programs]);

  const addProgram = () => {
    if (!programName.trim()) {
      alert("Program name is required");
      return;
    }

    setPrograms([
      ...programs,
      {
        id: Date.now(),
        name: programName,
        status: "Active",
      },
    ]);

    setProgramName("");
  };

  const toggleStatus = (id) => {
    setPrograms(
      programs.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "Active" ? "Inactive" : "Active" }
          : p
      )
    );
  };

  const deleteProgram = (id) => {
    if (window.confirm("Are you sure you want to delete this program?")) {
      setPrograms(programs.filter((p) => p.id !== id));
    }
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Program Management</h2>

        {/* Add Program */}
        <div className="card form-card">
          <input
            type="text"
            placeholder="Enter Program Name (e.g., B.Tech)"
            value={programName}
            onChange={(e) => setProgramName(e.target.value)}
          />

          <button className="primary-btn" onClick={addProgram}>
            Add Program
          </button>
        </div>

        {/* Program Table */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Program Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {programs.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty">
                    No Programs Found
                  </td>
                </tr>
              ) : (
                programs.map((program, index) => (
                  <tr key={program.id}>
                    <td>{index + 1}</td>
                    <td>{program.name}</td>
                    <td>
                      <span
                        className={
                          program.status === "Active"
                            ? "status active"
                            : "status inactive"
                        }
                      >
                        {program.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="link-btn"
                        onClick={() => toggleStatus(program.id)}
                      >
                        {program.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button
                        className="danger-btn"
                        onClick={() => deleteProgram(program.id)}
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

export default Program;
