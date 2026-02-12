import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/slices/authSlice';
import { useEffect } from 'react';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const onSubmit = (data) => {
    dispatch(login(data));
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-4">
          <h2 className="card-title text-center h3 fw-bold mb-4">管理員登入</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label
                htmlFor="username"
                className="form-label"
              >
                電子郵件地址
              </label>
              <input
                id="username"
                type="email"
                className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                {...register('username', { required: '電子郵件為必填欄位' })}
              />
              {errors.username && <div className="invalid-feedback">{errors.username.message}</div>}
            </div>
            <div className="mb-3">
              <label
                htmlFor="password"
                className="form-label"
              >
                密碼
              </label>
              <input
                id="password"
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                {...register('password', { required: '密碼為必填欄位' })}
              />
              {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
            </div>
            {error && <div className="alert alert-danger p-2">{error.message}</div>}
            <div className="d-grid gap-2 mt-3">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading === 'pending'}
              >
                {loading === 'pending' ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    <span className="ms-2">正在登入...</span>
                  </>
                ) : (
                  '登入'
                )}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate('/')}
              >
                取消登入
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
