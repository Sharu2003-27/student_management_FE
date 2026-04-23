import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents } from "../features/students/studentsSlice";
import { Link } from "react-router-dom";
import StudentList from "./StudentList.jsx";


const StudentView = () => {
  const dispatch = useDispatch();
  const { students, status, error } = useSelector((state) => state.students);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchStudents());
    }
  }, [status, dispatch]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1>Students</h1>
        <Link to="/students/add" className="btn btn-primary">Add student</Link>
      </div>
      
      {status === "loading" && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>Loading students data...</p>
        </div>
      )}
      
      {status === "error" && (
        <div className="card" style={{ borderColor: 'var(--danger)' }}>
          <p className="text-danger"><strong>Error:</strong> {error}</p>
          <button className="btn btn-success mt-4 w-auto" onClick={() => dispatch(fetchStudents())}>Retry</button>
        </div>
      )}
      
      {status === "success" && (
        <div className="card">
          <h2>Student List</h2>
          {students.length > 0 ? (
            <StudentList students={students} />
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No students registered yet.</p>
              <Link to="/students/add" className="text-primary">Add your first student</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentView;
