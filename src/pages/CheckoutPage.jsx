import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../store/slices/cartSlice';
import Swal from 'sweetalert2';

function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, final_total, loading } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    // Protected Route Logic
    if (!isAuthenticated) { // Use isAuthenticated from Redux
      navigate('/login');
    }
    // Redirect if cart is empty
    if (cartItems.length === 0 && loading === 'succeeded') {
      navigate('/products');
    }
  }, [navigate, cartItems, loading, isAuthenticated]); // Add isAuthenticated to dependency array

  const onSubmit = async (data) => {
    const orderData = {
      user: {
        name: data.name,
        email: data.email,
        tel: data.phone,
        address: data.address,
      },
      message: data.message || '',
    };

    try {
      const result = await dispatch(createOrder(orderData)).unwrap();
      Swal.fire({
        title: '訂單已建立！',
        text: `您的訂單編號是 ${result.orderId}。感謝您的購買！`,
        icon: 'success',
        confirmButtonText: 'OK'
      }).then(() => {
        navigate('/');
      });
    } catch (err) {
      Swal.fire({
        title: '錯誤！',
        text: err.message || '無法建立訂單。',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  };

  return (
    <div className="container p-4">
      <h1 className="h2 fw-bold mb-4">結帳</h1>
      <div className="row g-5">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h2 className="h4 mb-0">訂單摘要</h2>
            </div>
            <div className="card-body">
              {cartItems.map(item => (
                <div key={item.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <span>{item.product.title} x {item.qty}</span>
                  <span>${item.final_total}</span>
                </div>
              ))}
              <div className="d-flex justify-content-between align-items-center fw-bold h5 mt-3">
                <span>總計</span>
                <span>${final_total}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h2 className="h4 mb-0">運送資訊</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">電子郵件</label>
                  <input
                    id="email"
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    {...register('email', { required: '電子郵件為必填欄位', pattern: { value: /^\S+@\S+$/i, message: '電子郵件地址無效' } })}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">姓名</label>
                  <input
                    id="name"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    {...register('name', { required: '姓名為必填欄位' })}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">電話</label>
                  <input
                    id="phone"
                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    {...register('phone', {
                      required: '電話號碼為必填欄位',
                      pattern: {
                        value: /^(\+\d{1,4}\s?)?(\(\d{1,4}\)\s?)?\d{1,4}[\s.-]?\d{1,4}[\s.-]?\d{1,9}$/,
                        message: '電話號碼格式無效'
                      }
                    })}
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="address" className="form-label">地址</label>
                  <input
                    id="address"
                    className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                    {...register('address', { required: '地址為必填欄位' })}
                  />
                  {errors.address && <div className="invalid-feedback">{errors.address.message}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">留言</label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows="3"
                    {...register('message')}
                  />
                </div>
                <button type="submit" className="btn btn-success w-100 btn-lg" disabled={loading === 'pending'}>
                  {loading === 'pending' ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      <span className="ms-2">正在下訂單...</span>
                    </>
                  ) : (
                    '下訂單'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
