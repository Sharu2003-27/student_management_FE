import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addStudentAsync, updateStudentAsync } from "../features/students/studentsSlice";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const StudentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  
  const existingStudent = location.state?.student;

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    grade: "",
    gender: "Male",
    attendance: "",
    marks: ""
  });

  useEffect(() => {
    if (existingStudent) {
      setFormData({
        name: existingStudent.name,
        age: existingStudent.age,
        grade: existingStudent.grade,
        gender: existingStudent.gender || "Male",
        attendance: existingStudent.attendance || "",
        marks: existingStudent.marks || ""
      });
    }
  }, [existingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      dispatch(updateStudentAsync({ id, updatedStudent: formData }));
    } else {
      dispatch(addStudentAsync(formData));
    }
    navigate("/students");
  };

  return (
    <div className="container">
      <h1>{id ? "Edit Student" : "Register Student"}</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="mb-3">
              <label className="form-label">Age</label>
              <input
                type="number"
                name="age"
                className="form-control"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Grade</label>
              <input
                type="text"
                name="grade"
                className="form-control"
                placeholder="Grade"
                value={formData.grade}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Gender</label>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>
            </div>
          </div>

          {id && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="mb-3">
                <label className="form-label">Attendance (%)</label>
                <input
                  type="number"
                  name="attendance"
                  className="form-control"
                  placeholder="Attendance"
                  value={formData.attendance}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Marks</label>
                <input
                  type="number"
                  name="marks"
                  className="form-control"
                  placeholder="Marks"
                  value={formData.marks}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div style={{ marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {id ? "Save Changes" : "Register Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
