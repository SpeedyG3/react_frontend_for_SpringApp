import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import AdminLogin from './pages/AdminLogin'
import UserLogin from './pages/UserLogin'
import UserRegister from './pages/UserRegister'
import Welcome from './pages/Welcome'
import Survey from './pages/Survey'
import AdminDashboard from './pages/AdminDashboard'
import FeedbackView from './pages/FeedbackView'
import AdminRegister from './pages/AdminRegister'
import FeedbackReply from './pages/FeedbackReply';
import ProtectedRoute from './components/auth/ProtectedRoute'
import './App.css'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/register" element={<UserRegister />} />
        <Route path="/welcome" element={<ProtectedRoute><Welcome /></ProtectedRoute>} />
        <Route path="/survey" element={<ProtectedRoute><Survey /></ProtectedRoute>} />
        <Route path="/feedback" element={<ProtectedRoute><FeedbackView /></ProtectedRoute>} />
        <Route path="/admin/dashboard" element={<ProtectedRoute requiredRole="ADMIN"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/register" element={<ProtectedRoute requiredRole="ADMIN"><AdminRegister /></ProtectedRoute>} />
        <Route path="/admin/feedback/reply" element={<ProtectedRoute requiredRole="ADMIN"><FeedbackReply /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}