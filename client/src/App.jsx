import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes for each role */}
        <Route path="/admin-dashboard" element={<Dashboard role="admin" />} />
        <Route path="/student-dashboard" element={<Dashboard role="student" />} />
        <Route path="/class_teacher-dashboard" element={<Dashboard role="class_teacher" />} />
        <Route path="/subject_teacher-dashboard" element={<Dashboard role="subject_teacher" />} />

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
