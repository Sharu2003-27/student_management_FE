import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation.jsx";
import StudentView from "./components/StudentView.jsx";
import StudentDetail from "./components/StudentDetail.jsx";
import StudentForm from "./components/StudentForm.jsx";
import ClassView from "./components/ClassView.jsx";
import SchoolView from "./components/SchoolView.jsx";
import TeacherView from "./components/TeacherView.jsx";
import TeacherDetail from "./components/TeacherDetail.jsx";
import TeacherForm from "./components/TeacherForm.jsx";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<StudentView />} />
            <Route path="/students" element={<StudentView />} />
            <Route path="/students/:id" element={<StudentDetail />} />
            <Route path="/students/add" element={<StudentForm />} />
            <Route path="/students/edit/:id" element={<StudentForm />} />
            <Route path="/classes" element={<ClassView />} />
            <Route path="/school" element={<SchoolView />} />
            <Route path="/teachers" element={<TeacherView />} />
            <Route path="/teachers/:id" element={<TeacherDetail />} />
            <Route path="/teachers/add" element={<TeacherForm />} />
            <Route path="/teachers/edit/:id" element={<TeacherForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
