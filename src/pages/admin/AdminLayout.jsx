import { useEffect } from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { checkAuthStatus, logout } from '../../store/slices/authSlice';

function AdminLayout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    // Check token validity with the API
    dispatch(checkAuthStatus());
  }, [dispatch]);

  useEffect(() => {
    // If check fails (isAuthenticated becomes false after checking), redirect to login
    if (loading === 'succeeded' && !isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, loading, navigate]);
  
  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  // Show loading screen while checking auth
  if (loading !== 'succeeded') {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">載入中...</span>
        </div>
      </div>
    );
  }
  
  // If auth check is successful and user is authenticated, render the admin layout
  return isAuthenticated ? (
    <div>
      <header className="navbar navbar-dark bg-dark p-3">
        <div className="container-fluid">
          <h1 className="navbar-brand mb-0 h1">管理面板</h1>
          <div className="d-flex">
            <Link to="/" className="btn btn-outline-light me-2">回到前台</Link>
            <button onClick={handleLogout} className="btn btn-outline-light">登出</button>
          </div>
        </div>
      </header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  ) : null; // or a redirect component, but useEffect handles redirection
}

export default AdminLayout;
