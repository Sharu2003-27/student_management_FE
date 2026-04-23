import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTeacherAsync, updateTeacherAsync } from "../features/teachers/teachersSlice";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const TeacherForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  
  const existingTeacher = location.state?.teacher;

  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    experience: "",
    contact: ""
  });

  useEffect(() => {
    if (existingTeacher) {
      setFormData({
        name: existingTeacher.name,
        subject: existingTeacher.subject,
        experience: existingTeacher.experience,
        contact: existingTeacher.contact
      });
    }
  }, [existingTeacher]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      dispatch(updateTeacherAsync({ id, updatedTeacher: formData }));
    } else {
      dispatch(addTeacherAsync(formData));
    }
    navigate("/teachers");
  };

  return (
    <div className="container">
      <h1>{id ? "Edit Teacher" : "Add New Teacher"}</h1>
      <div className="card" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="e.g. Dr. Jane Smith"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Subject Specialization</label>
            <input
              type="text"
              name="subject"
              className="form-control"
              placeholder="e.g. Mathematics"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="mb-3">
              <label className="form-label">Experience (Years)</label>
              <input
                type="number"
                name="experience"
                className="form-control"
                placeholder="Years"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Contact Number</label>
              <input
                type="text"
                name="contact"
                className="form-control"
                placeholder="Contact"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {id ? "Update Teacher" : "Save Teacher"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherForm;
