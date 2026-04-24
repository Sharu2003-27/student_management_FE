# EduManage - School Management System

EduManage is a modern, responsive web application for managing students, teachers, and school operations. Built with React and Redux Toolkit, it provides a seamless interface for educational data management.

## 🚀 Key Features

- **Student Management**: Full CRUD operations for students (Add, View, Edit, Delete).
- **Teacher Management**: Comprehensive management of teaching staff.
- **Class View**: Overview of school classes and student distribution.
- **School Dashboard**: High-level statistics including total students, average attendance, and top performers.
- **Modern UI**: Clean, premium design with a focus on user experience.
- **State Management**: Robust state handling using Redux Toolkit.

## 🛠️ Tech Stack

- **Frontend**: React (v19)
- **State Management**: Redux Toolkit
- **Routing**: React Router (v7)
- **Styling**: Vanilla CSS with a custom modern design system
- **HTTP Client**: Axios
- **Build Tool**: Vite

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Sharu2003-27/student_management_FE.git
   cd student_management_FE
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🌐 Backend Configuration & Proxy

The application is configured to talk to a Vercel-deployed backend. To avoid CORS issues during local development, a **Vite Proxy** is configured in `vite.config.js`.

- **API Endpoint**: `https://student-management-7nocfgkj1-sharayu-borudes-projects.vercel.app`
- **Proxy Prefix**: `/api`

Requests made to `/api/*` are automatically forwarded to the backend deployment.

## 📄 License

This project is for educational purposes.
