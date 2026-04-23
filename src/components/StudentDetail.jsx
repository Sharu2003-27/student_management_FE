import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteStudentAsync } from "../features/students/studentsSlice";

const StudentDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const student = useSelector((state) => 
    state.students.students.find((s) => s._id === id)
  );

  if (!student) {
    return <div className="container mt-4"><h3>Student not found</h3></div>;
  }

  const handleDelete = () => {
    dispatch(deleteStudentAsync(id));
    navigate("/students");
  };

  return (
    <div className="container">
      <h1>Student Details</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Name</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{student.name}</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Grade</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{student.grade}</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Age</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{student.age}</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Gender</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{student.gender}</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Attendance</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{student.attendance}%</p>
          </div>
          <div>
            <p className="form-label" style={{ marginBottom: '0.25rem' }}>Marks</p>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>{student.marks}</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          <Link 
            to={`/students/edit/${id}`} 
            state={{ student }} 
            className="btn btn-warning"
            style={{ flex: 1 }}
          >
            Edit Details
          </Link>
          <button onClick={handleDelete} className="btn btn-danger" style={{ flex: 1 }}>Delete Student</button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
