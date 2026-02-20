import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import MainLayout from "../Components/MainLayout";

const QPGenerator = () => {
    const [questions, setQuestions] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [branches, setBranches] = useState([]);
    const [courses, setCourses] = useState([]);

    const [program, setProgram] = useState("");
    const [branch, setBranch] = useState("");
    const [course, setCourse] = useState("");
    const [marks, setMarks] = useState("");
    const [file, setFile] = useState(null);

    useEffect(() => {
        setQuestions(JSON.parse(localStorage.getItem("questionBank")) || []);
        setPrograms(JSON.parse(localStorage.getItem("programs")) || []);
        setBranches(JSON.parse(localStorage.getItem("branches")) || []);
        setCourses(JSON.parse(localStorage.getItem("courses")) || []);
    }, []);

    useEffect(() => {
        localStorage.setItem("questionBank", JSON.stringify(questions));
    }, [questions]);

    const addQuestion = () => {
        if (!program || !branch || !course || !marks || !file) {
            alert("All fields required");
            return;
        }

        const newQuestion = {
            id: Date.now(),
            program,
            branch,
            course,
            fileName: file.name,
            marks: Number(marks),
            unit: "Unit-1",
            co: "CO1",
            bloom: "Understand",
            difficulty: "Medium",
            uploadedAt: new Date().toLocaleString(),
        };

        setQuestions([...questions, newQuestion]);
        setProgram("");
        setBranch("");
        setCourse("");
        setMarks("");
        setFile(null);
    };

    return (
        <MainLayout>
        <div className="layout">
            <div className="dashboard">
                <h2 className="page-title">Question Bank (Admin)</h2>

                <div className="card form-grid">
                    <select value={program} onChange={(e) => setProgram(e.target.value)}>
                        <option value="">Select Program</option>
                        {programs.map((p) => (
                            <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                    </select>

                    <select value={branch} onChange={(e) => setBranch(e.target.value)}>
                        <option value="">Select Branch</option>
                        {branches.map((b) => (
                            <option key={b.id} value={b.name}>{b.name}</option>
                        ))}
                    </select>

                    <select value={course} onChange={(e) => setCourse(e.target.value)}>
                        <option value="">Select Course</option>
                        {courses.map((c) => (
                            <option key={c.id} value={c.courseName}>{c.courseName}</option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Marks"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                    />

                    <input
                        type="file"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="full-width"
                    />

                    <button className="primary-btn full-width" onClick={addQuestion}>
                        Upload Question
                    </button>
                </div>
            </div>
        </div>
        </MainLayout>
    );
};

export default QPGenerator;
