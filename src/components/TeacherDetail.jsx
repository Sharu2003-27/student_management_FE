import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteTeacherAsync } from "../features/teachers/teachersSlice";

const TeacherDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const teacher = useSelector((state) => 
    state.teachers.teachers.find((t) => t._id === id)
  );

  if (!teacher) {
    return <div className="container mt-4"><h3>Teacher not found</h3></div>;
  }

  const handleDelete = () => {
    dispatch(deleteTeacherAsync(id));
    navigate("/teachers");
  };

  return (
    <div className="container">
      <h1>Teacher Details</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Name</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{teacher.name}</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Subject</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{teacher.subject}</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Experience</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{teacher.experience} Years</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Contact</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{teacher.contact}</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          <Link 
            to={`/teachers/edit/${id}`} 
            state={{ teacher }} 
            className="btn btn-warning"
            style={{ flex: 1 }}
          >
            Edit Details
          </Link>
          <button onClick={handleDelete} className="btn btn-danger" style={{ flex: 1 }}>Remove Teacher</button>
        </div>
      </div>
    </div>
  );
};

export default TeacherDetail;
