import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const Branch = () => {
  const [branchName, setBranchName] = useState("");
  const [branchCode, setBranchCode] = useState("");
  const [branches, setBranches] = useState([]);

  // Load branches
  useEffect(() => {
    const storedBranches = JSON.parse(localStorage.getItem("branches")) || [];
    setBranches(storedBranches);
  }, []);

  // Save branches
  useEffect(() => {
    localStorage.setItem("branches", JSON.stringify(branches));
  }, [branches]);

  const addBranch = () => {
    if (!branchName.trim() || !branchCode.trim()) {
      alert("Branch name and code are required");
      return;
    }

    setBranches([
      ...branches,
      {
        id: Date.now(),
        name: branchName,
        code: branchCode,
        status: "Active",
      },
    ]);

    setBranchName("");
    setBranchCode("");
  };

  const toggleStatus = (id) => {
    setBranches(
      branches.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "Active" ? "Inactive" : "Active" }
          : b
      )
    );
  };

  const deleteBranch = (id) => {
    if (window.confirm("Are you sure you want to delete this branch?")) {
      setBranches(branches.filter((b) => b.id !== id));
    }
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Branch Management</h2>

        {/* Add Branch */}
        <div className="card form-card">
          <input
            type="text"
            placeholder="Branch Name (e.g., CSE)"
            value={branchName}
            onChange={(e) => setBranchName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Branch Code (e.g., 05)"
            value={branchCode}
            onChange={(e) => setBranchCode(e.target.value)}
          />

          <button className="primary-btn" onClick={addBranch}>
            Add Branch
          </button>
        </div>

        {/* Branch Table */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Branch Name</th>
                <th>Branch Code</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {branches.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty">
                    No Branches Found
                  </td>
                </tr>
              ) : (
                branches.map((branch, index) => (
                  <tr key={branch.id}>
                    <td>{index + 1}</td>
                    <td>{branch.name}</td>
                    <td>{branch.code}</td>
                    <td>
                      <span
                        className={
                          branch.status === "Active"
                            ? "status active"
                            : "status inactive"
                        }
                      >
                        {branch.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="link-btn"
                        onClick={() => toggleStatus(branch.id)}
                      >
                        {branch.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button
                        className="danger-btn"
                        onClick={() => deleteBranch(branch.id)}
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

export default Branch;
