import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTeachers } from "../features/teachers/teachersSlice";
import { Link } from "react-router-dom";

const TeacherView = () => {
  const dispatch = useDispatch();
  const { teachers, status, error } = useSelector((state) => state.teachers);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTeachers());
    }
  }, [status, dispatch]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1>Teachers</h1>
        <Link to="/teachers/add" className="btn btn-primary">Add teacher</Link>
      </div>
      
      {status === "loading" && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p>Loading teachers data...</p>
        </div>
      )}
      
      {status === "error" && (
        <div className="card" style={{ borderColor: 'var(--danger)' }}>
          <p className="text-danger"><strong>Error:</strong> {error}</p>
          <button className="btn btn-success mt-4 w-auto" onClick={() => dispatch(fetchTeachers())}>Retry</button>
        </div>
      )}
      
      {status === "success" && (
        <div className="card">
          <h2>Teacher List</h2>
          {teachers.length > 0 ? (
            <ul className="list-group">
              {teachers.map((teacher) => (
                <li key={teacher._id} className="list-group-item">
                  <Link to={`/teachers/${teacher._id}`} className="text-primary">
                    {teacher.name}
                  </Link>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    {teacher.subject} | Exp: {teacher.experience} Years
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No teachers found in the records.</p>
              <Link to="/teachers/add" className="text-primary">Add a new teacher</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherView;
