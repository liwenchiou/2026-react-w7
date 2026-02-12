import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getCart, updateCartItem, deleteCartItem } from '../store/slices/cartSlice';
import Swal from 'sweetalert2';
import debounce from '../utils/debounce'; // Import debounce utility

function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, final_total, loading, error } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  // Debounced version of the update logic
  const debouncedUpdateCartItem = useCallback(
    debounce(async (item, newQty) => {
      try {
        await dispatch(updateCartItem({ cartItemId: item.id, productId: item.product_id, qty: newQty })).unwrap();
        Swal.fire({
          title: '成功',
          text: '商品數量已更新',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        Swal.fire('錯誤', err.message || '更新數量失敗', 'error');
      }
    }, 500), // 500ms debounce delay
    [dispatch]
  );

  const handleUpdateQty = (item, newQty) => {
    if (newQty < 1) {
      Swal.fire('錯誤', '數量不能小於1', 'error');
      return;
    }
    // Call the debounced version
    debouncedUpdateCartItem(item, newQty);
  };

  const handleDeleteItem = (item) => {
    Swal.fire({
      title: '您確定嗎？',
      text: `您即將從購物車中移除 ${item.product.title}。`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: '是的，刪除它！'
    }).then(async (result) => { // Make this async
      if (result.isConfirmed) {
        try {
          await dispatch(deleteCartItem(item.id)).unwrap();
          Swal.fire(
            '已刪除！',
            `${item.product.title} 已從您的購物車中移除。`,
            'success'
          );
        } catch (err) {
          Swal.fire('錯誤', err.message || '移除商品失敗', 'error');
        }
      }
    });
  };

  if (loading === 'pending') {
    return <div className="text-center p-5">正在載入您的購物車...</div>;
  }

  if (error) {
    return <div className="text-center p-5 text-danger">錯誤: {error.message || '無法取得購物車'}</div>;
  }

  return (
    <div className="container p-4">
      <h1 className="h2 fw-bold mb-4">您的購物車</h1>
      {cartItems.length === 0 ? (
        <p>您的購物車是空的。</p>
      ) : (
        <>
          <div className="d-grid gap-3">
            {cartItems.map((item) => (
              <div key={item.id} className="card p-3">
                <div className="row g-0 align-items-center">
                  <div className="col-md-2">
                    <img src={item.product.imageUrl} alt={item.product.title} className="img-fluid rounded-start" />
                  </div>
                  <div className="col-md-10">
                    <div className="card-body d-flex flex-column flex-md-9 align-items-center">
                      <div className="flex-grow-1 mb-2 mb-md-0">
                        <h2 className="h5 card-title">{item.product.title}</h2>
                        <p className="card-text text-muted">${item.product.price}</p>
                      </div>
                      <div className="d-flex align-items-center">
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) => handleUpdateQty(item, Number(e.target.value))}
                          className="form-control text-center mx-3"
                          style={{ width: '80px' }}
                        />
                        <p className="mb-0 text-end" style={{ width: '120px' }}>
                          小計: ${item.final_total}
                        </p>
                        <button onClick={() => handleDeleteItem(item)} className="btn btn-outline-danger ms-3">
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-end">
            <h2 className="h3 fw-bold">總計: ${final_total}</h2>
            <Link to="/checkout" className="btn btn-success mt-3 px-4 py-2">
              前往結帳
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
