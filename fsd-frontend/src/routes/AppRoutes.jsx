import { Routes, Route } from 'react-router-dom';
import studentRoutes from './studentRoutes';
import Login from '../pages/Login';
import FlashPage from '../pages/FlashPage';
import Register from '../pages/Register';
import MainLayout from '../layout/MainLayout.jsx';
import AuthLayout from '../layout/AuthLayout.jsx';
import collegeRoutes from './collegeRoutes.jsx';

const AppRoutes = () => (
  <Routes>
    <Route
      path="/*"
      element={
        <AuthLayout>
          <FlashPage />
        </AuthLayout>
      }
    />
    <Route
      path="/login"
      element={
        <AuthLayout>
          <Login />
        </AuthLayout>
      }
    />
    <Route
      path="/register"
      element={
        <AuthLayout>
          <Register />
        </AuthLayout>
      }
    />
    {/* Student routes nested under /student */}
    <Route
      path="/student/*"
      element={
        <MainLayout>
          <Routes>
            {studentRoutes}
          </Routes>
        </MainLayout>
      }
    />
    <Route
      path="/college/*"
      element={
        <>
        <h1>College Page</h1>
          <Routes>
            {collegeRoutes}
          </Routes>
        </>
      }
    />
  </Routes>
);

export default AppRoutes;


{/* <Route
      path="/college/*"
      element={
        <MainLayout>
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminRoutes />
          </ProtectedRoute>
        </MainLayout>
      }
    /> */}