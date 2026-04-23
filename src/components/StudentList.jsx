import React from "react";
import { Link } from "react-router-dom";

const StudentList = ({ students }) => {
  return (
    <ul className="list-group">
      {students.map((student) => (
        <li key={student._id} className="list-group-item">
          <Link to={`/students/${student._id}`} className="text-primary">
            {student.name}
          </Link>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            Age: {student.age} | Grade: {student.grade}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default StudentList;
