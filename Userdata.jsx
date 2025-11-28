import React, { useState } from "react";

const StudentMarksTable = () => {
  const initialData = [
    { name: "Alice", subject: "Math", score: 85 },
    { name: "Bob", subject: "Science", score: 92 },
    { name: "Charlie", subject: "English", score: 78 },
    { name: "Diana", subject: "Math", score: 95 },
    { name: "Edward", subject: "Science", score: 67 },
    { name: "Fiona", subject: "English", score: 88 },
  ];

  const [students, setStudents] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [filters, setFilters] = useState({ subject: "", minScore: "", maxScore: "" });

  // Sorting logic
  const sortedStudents = [...students].sort((a, b) => {
    if (!sortConfig.key) return 0;
    let valA = a[sortConfig.key];
    let valB = b[sortConfig.key];

    if (typeof valA === "string") {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }

    if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  // Filtering logic
  const filteredStudents = sortedStudents.filter((student) => {
    const { subject, minScore, maxScore } = filters;
    let show = true;

    if (subject && student.subject !== subject) show = false;
    if (minScore && student.score < Number(minScore)) show = false;
    if (maxScore && student.score > Number(maxScore)) show = false;

    return show;
  });

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>🎓 Student Marks Table</h2>

      {/* Filters */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Subject:
          <select
            value={filters.subject}
            onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
          >
            <option value="">All</option>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
          </select>
        </label>
        <label style={{ marginLeft: "10px" }}>
          Min Score:
          <input
            type="number"
            value={filters.minScore}
            onChange={(e) => setFilters({ ...filters, minScore: e.target.value })}
          />
        </label>
        <label style={{ marginLeft: "10px" }}>
          Max Score:
          <input
            type="number"
            value={filters.maxScore}
            onChange={(e) => setFilters({ ...filters, maxScore: e.target.value })}
          />
        </label>
      </div>

      {/* Table */}
      <table style={{ borderCollapse: "collapse", margin: "0 auto", width: "70%" }}>
        <thead>
          <tr>
            <th onClick={() => requestSort("name")}>Name</th>
            <th onClick={() => requestSort("subject")}>Subject</th>
            <th onClick={() => requestSort("score")}>Score</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.subject}</td>
              <td>{student.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentMarksTable;