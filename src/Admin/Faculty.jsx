import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const Faculty = () => {
  const [faculties, setFaculties] = useState([]);

  const [form, setForm] = useState({
    honorific: "Mr.",
    name: "",
    empId: "",
    branch: "",
    phone: "",
    email: "",
  });

  // Load active branches
  const branches =
    JSON.parse(localStorage.getItem("branches"))?.filter(
      (b) => b.status === "Active"
    ) || [];

  useEffect(() => {
    const storedFaculties =
      JSON.parse(localStorage.getItem("faculties")) || [];
    setFaculties(storedFaculties);
  }, []);

  useEffect(() => {
    localStorage.setItem("faculties", JSON.stringify(faculties));
  }, [faculties]);

  const generatePassword = () => {
    return Math.random().toString(36).slice(-8);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addFaculty = () => {
    for (let key in form) {
      if (!form[key]) {
        alert("All fields are required");
        return;
      }
    }

    const newFaculty = {
      id: Date.now(),
      ...form,
      role: "faculty",
      password: generatePassword(),
      status: "Active",
    };

    setFaculties([...faculties, newFaculty]);
    alert(`Faculty Registered!\nPassword: ${newFaculty.password}`);

    setForm({
      honorific: "Mr.",
      name: "",
      empId: "",
      branch: "",
      phone: "",
      email: "",
    });
  };

  const toggleStatus = (id) => {
    setFaculties(
      faculties.map((f) =>
        f.id === id
          ? { ...f, status: f.status === "Active" ? "Inactive" : "Active" }
          : f
      )
    );
  };

  const deleteFaculty = (id) => {
    if (window.confirm("Delete this faculty?")) {
      setFaculties(faculties.filter((f) => f.id !== id));
    }
  };

  return (
    <MainLayout>
    <div className="layout">

      <div className="dashboard">
        <h2 className="page-title">Faculty Management</h2>

        {/* Faculty Registration Form */}
        <div className="card form-grid">
          <select
            name="honorific"
            value={form.honorific}
            onChange={handleChange}
          >
            <option>Mr.</option>
            <option>Mrs.</option>
            <option>Ms.</option>
            <option>Dr.</option>
          </select>

          <input
            name="name"
            placeholder="Faculty Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="empId"
            placeholder="EMP ID / PER NO"
            value={form.empId}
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

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email ID"
            value={form.email}
            onChange={handleChange}
          />

          <button className="primary-btn full-width" onClick={addFaculty}>
            Register Faculty
          </button>
        </div>

        {/* Faculty Table */}
        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>EMP ID</th>
                <th>Branch</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {faculties.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty">
                    No Faculty Found
                  </td>
                </tr>
              ) : (
                faculties.map((f, i) => (
                  <tr key={f.id}>
                    <td>{i + 1}</td>
                    <td>
                      {f.honorific} {f.name}
                    </td>
                    <td>{f.empId}</td>
                    <td>{f.branch}</td>
                    <td>{f.email}</td>
                    <td>{f.role}</td>
                    <td>
                      <span
                        className={
                          f.status === "Active"
                            ? "status active"
                            : "status inactive"
                        }
                      >
                        {f.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button
                        className="link-btn"
                        onClick={() => toggleStatus(f.id)}
                      >
                        {f.status === "Active" ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        className="danger-btn"
                        onClick={() => deleteFaculty(f.id)}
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

export default Faculty;
