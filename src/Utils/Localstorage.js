// src/utils/localstorage.js

const samplePrograms = [
  { id: 1, name: "B.Tech", status: "Active" },
  { id: 2, name: "M.Tech", status: "Active" },
  { id: 3, name: "MBA", status: "Active" },
];

const sampleBranches = [
  { id: 1, name: "CSE", code: "05", status: "Active" },
  { id: 2, name: "IT", code: "12", status: "Active" },
  { id: 3, name: "ECE", code: "04", status: "Active" },
  { id: 4, name: "CSE-AIML", code: "42", status: "Active" },
  { id: 5, name: "CSE-AIDS", code: "45", status: "Active" },
];

const sampleCourses = [
  {
    id: 1,
    courseName: "Data Structures",
    courseCode: "CS201",
    branch: "CSE",
    regulation: "AR23",
    year: "II",
    semester: "I",
    courseType: "Theory",
    electiveType: "Core",
    credits: 4,
    status: "Active",
  },
  {
    id: 2,
    courseName: "Python Programming",
    courseCode: "CS202",
    branch: "CSE",
    regulation: "AR23",
    year: "I",
    semester: "II",
    courseType: "Theory",
    electiveType: "Core",
    credits: 3,
    status: "Active",
  },
  {
    id: 3,
    courseName: "Database Management Systems",
    courseCode: "CS301",
    branch: "IT",
    regulation: "AR21",
    year: "II",
    semester: "II",
    courseType: "Theory",
    electiveType: "Core",
    credits: 4,
    status: "Active",
  },
  {
    id: 4,
    courseName: "Machine Learning",
    courseCode: "CS401",
    branch: "CSE-AIML",
    regulation: "AR23",
    year: "III",
    semester: "I",
    courseType: "Theory",
    electiveType: "Professional Elective",
    credits: 3,
    status: "Active",
  },
  {
    id: 5,
    courseName: "Big Data Analytics",
    courseCode: "CS402",
    branch: "CSE-AIDS",
    regulation: "AR23",
    year: "III",
    semester: "II",
    courseType: "Theory",
    electiveType: "Professional Elective",
    credits: 3,
    status: "Active",
  },
];

// ✅ Seed ONLY if not already present
if (!localStorage.getItem("programs")) {
  localStorage.setItem("programs", JSON.stringify(samplePrograms));
}

if (!localStorage.getItem("branches")) {
  localStorage.setItem("branches", JSON.stringify(sampleBranches));
}

if (!localStorage.getItem("courses")) {
  localStorage.setItem("courses", JSON.stringify(sampleCourses));
}
