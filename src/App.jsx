import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DocumentProvider } from './context/DocumentContext';
import { ToastContainer } from './components/Notification';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboardPage from './pages/UserDashboardPage';
import UploadDocumentPage from './pages/UploadDocumentPage';
import MyDocumentsPage from './pages/MyDocumentsPage';
import TrackDocumentPage from './pages/TrackDocumentPage';
import HistoryNotificationsPage from './pages/HistoryNotificationsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminReviewPage from './pages/AdminReviewPage';
import AdminUsersPage from './pages/AdminUsersPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DocumentProvider>
          <ToastContainer />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/track" element={<TrackDocumentPage />} />

            {/* Student & Employee Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={['student', 'employee']}>
                  <UserDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/upload"
              element={
                <ProtectedRoute allowedRoles={['student', 'employee']}>
                  <UploadDocumentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/documents"
              element={
                <ProtectedRoute allowedRoles={['student', 'employee']}>
                  <MyDocumentsPage />
                </ProtectedRoute>
              }
            />

            {/* Shared Authenticated History & Notifications */}
            <Route
              path="/history"
              element={
                <ProtectedRoute allowedRoles={['student', 'employee', 'admin']}>
                  <HistoryNotificationsPage />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/review"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminReviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminUsersPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DocumentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
