import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateSchoolStats } from "../features/school/schoolSlice";

const SchoolView = () => {
  const dispatch = useDispatch();
  const { students } = useSelector((state) => state.students);
  const { teachers } = useSelector((state) => state.teachers);
  const { totalStudents, averageAttendance, averageMarks, topStudent } = useSelector((state) => state.school);

  useEffect(() => {
    if (students.length > 0) {
      const total = students.length;
      const sumAttendance = students.reduce((acc, curr) => acc + (Number(curr.attendance) || 0), 0);
      const sumMarks = students.reduce((acc, curr) => acc + (Number(curr.marks) || 0), 0);
      const avgAtt = (sumAttendance / total).toFixed(2);
      const avgMarks = (sumMarks / total).toFixed(2);
      
      const top = [...students].sort((a, b) => (b.marks || 0) - (a.marks || 0))[0];

      dispatch(updateSchoolStats({
        totalStudents: total,
        averageAttendance: avgAtt,
        averageMarks: avgMarks,
        topStudent: top ? top.name : "-"
      }));
    }
  }, [students, dispatch]);

  return (
    <div className="container">
      <h1>School Dashboard</h1>
      
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{totalStudents}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average Attendance</div>
          <div className="stat-value">{averageAttendance}%</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average Marks</div>
          <div className="stat-value">{averageMarks}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Top Performer</div>
          <div className="stat-value" style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>{topStudent}</div>
        </div>
      </div>

      <div className="card mt-4">
        <h2>Teachers Overview</h2>
        <div className="stat-card" style={{ border: 'none', padding: 0 }}>
          <div className="stat-label">Staff Count</div>
          <div className="stat-value">{teachers.length}</div>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Active faculty members across all departments.</p>
        </div>
      </div>
    </div>
  );
};

export default SchoolView;
