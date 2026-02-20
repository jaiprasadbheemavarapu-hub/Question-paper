import React, { useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const ChangePassword = () => {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");

  const handleChange = () => {
    const user = JSON.parse(localStorage.getItem("loggedUser"));
    const faculties =
      JSON.parse(localStorage.getItem("faculties")) || [];

    if (user.password !== oldPass) {
      alert("Old password incorrect");
      return;
    }

    const updated = faculties.map((f) =>
      f.id === user.id ? { ...f, password: newPass } : f
    );

    localStorage.setItem("faculties", JSON.stringify(updated));
    localStorage.setItem(
      "loggedUser",
      JSON.stringify({ ...user, password: newPass })
    );

    alert("Password changed successfully");
    setOldPass("");
    setNewPass("");
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Change Password</h2>

        <div className="card form-card">
          <input
            type="password"
            placeholder="Old Password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />
          <button className="primary-btn" onClick={handleChange}>
            Update Password
          </button>
        </div>
      </div>
    </div>
    </MainLayout>
  );
};

export default ChangePassword;
