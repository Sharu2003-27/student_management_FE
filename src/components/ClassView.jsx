import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter, setSortBy } from "../features/students/studentsSlice";

const ClassView = () => {
  const dispatch = useDispatch();
  const { students, filter, sortBy } = useSelector((state) => state.students);

  const handleFilterChange = (e) => {
    dispatch(setFilter(e.target.value));
  };

  const handleSortChange = (e) => {
    dispatch(setSortBy(e.target.value));
  };

  const filteredStudents = students.filter((student) => {
    if (filter === "All") return true;
    if (filter === "Boys") return student.gender === "Male";
    if (filter === "Girls") return student.gender === "Female";
    return true;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "Name") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "Marks") {
      return (b.marks || 0) - (a.marks || 0);
    } else if (sortBy === "Attendance") {
      return (b.attendance || 0) - (a.attendance || 0);
    }
    return 0;
  });

  return (
    <div className="container">
      <h1>Class View</h1>
      
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="filterGender">Filter by Gender: </label>
        <select 
          id="filterGender" 
          value={filter} 
          onChange={handleFilterChange}
        >
          <option value="All">All</option>
          <option value="Boys">Boys</option>
          <option value="Girls">Girls</option>
        </select>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="sortBy">Sort by: </label>
        <select 
          id="sortBy" 
          value={sortBy} 
          onChange={handleSortChange}
        >
          <option value="Name">Name</option>
          <option value="Marks">Marks</option>
          <option value="Attendance">Attendance</option>
        </select>
      </div>

      <ul>
        {sortedStudents.map((student) => (
          <li key={student._id}>
            {student.name} - {student.gender} - Marks: {student.marks ?? "Unknown"} - Attendance: {student.attendance ?? "Unknown"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClassView;
