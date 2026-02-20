import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const Regulation = () => {
  const [regulationName, setRegulationName] = useState("");
  const [regulations, setRegulations] = useState([]);

  useEffect(() => {
    const storedRegulations =
      JSON.parse(localStorage.getItem("regulations")) || [];
    setRegulations(storedRegulations);
  }, []);

  useEffect(() => {
    localStorage.setItem("regulations", JSON.stringify(regulations));
  }, [regulations]);

  const addRegulation = () => {
    if (!regulationName.trim()) {
      alert("Regulation name is required");
      return;
    }

    setRegulations([
      ...regulations,
      {
        id: Date.now(),
        name: regulationName,
        status: "Active",
      },
    ]);

    setRegulationName("");
  };

  const toggleStatus = (id) => {
    setRegulations(
      regulations.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "Active" ? "Inactive" : "Active" }
          : r
      )
    );
  };

  const deleteRegulation = (id) => {
    if (window.confirm("Are you sure you want to delete this regulation?")) {
      setRegulations(regulations.filter((r) => r.id !== id));
    }
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Regulation Management</h2>

        {/* Add Regulation */}
        <div className="card form-card">
          <input
            type="text"
            placeholder="Regulation Name (e.g., AR23)"
            value={regulationName}
            onChange={(e) => setRegulationName(e.target.value)}
          />

          <button className="primary-btn" onClick={addRegulation}>
            Add Regulation
          </button>
        </div>

        {/* Regulation Table */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Regulation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {regulations.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty">
                    No Regulations Found
                  </td>
                </tr>
              ) : (
                regulations.map((regulation, index) => (
                  <tr key={regulation.id}>
                    <td>{index + 1}</td>
                    <td>{regulation.name}</td>
                    <td>
                      <span
                        className={
                          regulation.status === "Active"
                            ? "status active"
                            : "status inactive"
                        }
                      >
                        {regulation.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="link-btn"
                        onClick={() => toggleStatus(regulation.id)}
                      >
                        {regulation.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>
                      <button
                        className="danger-btn"
                        onClick={() => deleteRegulation(regulation.id)}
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

export default Regulation;
