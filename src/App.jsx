import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layouts
import MainLayout from './components/layouts/MainLayout';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Dashboard Pages
import StudentDashboard from './pages/dashboard/StudentDashboard';
import InstructorDashboard from './pages/dashboard/InstructorDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';

// Course Pages
import CourseList from './pages/courses/CourseList';
import CourseDetail from './pages/courses/CourseDetail';
import CourseCreate from './pages/courses/CourseCreate';
import CourseEdit from './pages/courses/CourseEdit';

// Quiz Pages
import QuizList from './pages/quizzes/QuizList';
import QuizCreate from './pages/quizzes/QuizCreate';
import QuizAttempt from './pages/quizzes/QuizAttempt';
import QuizResults from './pages/quizzes/QuizResults';

// Analytics Pages
import Analytics from './pages/analytics/Analytics';

import ThemeProvider from './context/ThemeContext';
import NotificationProvider from './context/NotificationContext';
import Notification from './components/common/Notification';  // ✅ FIXED import
import UserProfile from './pages/profile/UserProfile';
import Settings from './pages/profile/Settings';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    if (user.role === 'STUDENT') {
      return <Navigate to="/dashboard/student" replace />;
    } else if (user.role === 'INSTRUCTOR') {
      return <Navigate to="/dashboard/instructor" replace />;
    } else if (user.role === 'ADMIN') {
      return <Navigate to="/dashboard/admin" replace />;
    }
  }
  
  return children;
};

function App() {
  const { isAuthenticated, user } = useAuth();

  return (
    <ThemeProvider>
      <NotificationProvider>
        <Notification /> {/* ✅ Will now work correctly */}
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={isAuthenticated ? <Navigate to={`/dashboard/${user.role.toLowerCase()}`} /> : <Login />} />
          <Route path="/register" element={isAuthenticated ? <Navigate to={`/dashboard/${user.role.toLowerCase()}`} /> : <Register />} />
          
          {/* Main Layout with Protected Routes */}
          <Route path="/" element={<MainLayout />}>
            {/* Dashboard Routes */}
            <Route path="dashboard">
              <Route path="student" element={
                <ProtectedRoute allowedRoles={['STUDENT']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />
              <Route path="instructor" element={
                <ProtectedRoute allowedRoles={['INSTRUCTOR']}>
                  <InstructorDashboard />
                </ProtectedRoute>
              } />
              <Route path="admin" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Route>
            
            {/* Course Routes */}
            <Route path="courses">
              <Route index element={
                <ProtectedRoute>
                  <CourseList />
                </ProtectedRoute>
              } />
              <Route path=":id" element={
                <ProtectedRoute>
                  <CourseDetail />
                </ProtectedRoute>
              } />
              <Route path="create" element={
                <ProtectedRoute allowedRoles={['INSTRUCTOR', 'ADMIN']}>
                  <CourseCreate />
                </ProtectedRoute>
              } />
              <Route path="edit/:id" element={
                <ProtectedRoute allowedRoles={['INSTRUCTOR', 'ADMIN']}>
                  <CourseEdit />
                </ProtectedRoute>
              } />
            </Route>
            
            {/* Quiz Routes */}
            <Route path="quizzes">
              <Route index element={
                <ProtectedRoute>
                  <QuizList />
                </ProtectedRoute>
              } />
              <Route path="create" element={
                <ProtectedRoute allowedRoles={['INSTRUCTOR', 'ADMIN']}>
                  <QuizCreate />
                </ProtectedRoute>
              } />
              <Route path="attempt/:id" element={
                <ProtectedRoute allowedRoles={['STUDENT']}>
                  <QuizAttempt />
                </ProtectedRoute>
              } />
              <Route path="results/:id" element={
                <ProtectedRoute>
                  <QuizResults />
                </ProtectedRoute>
              } />
            </Route>
            
            {/* Analytics Routes */}
            <Route path="analytics" element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            } />
            
            {/* Profile Routes */}
            <Route path="profile" element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            } />
            <Route path="settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />
          </Route>
          
          {/* Redirect root to login or dashboard based on auth status */}
          <Route path="/" element={
            isAuthenticated 
              ? <Navigate to={`/dashboard/${user.role.toLowerCase()}`} replace /> 
              : <Navigate to="/login" replace />
          } />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
