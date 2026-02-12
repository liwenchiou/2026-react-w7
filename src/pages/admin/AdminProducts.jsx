import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminProducts, deleteProduct } from '../../store/slices/productSlice';
import Swal from 'sweetalert2';
import AdminProductModal from '../../components/AdminProductModal';

function AdminProducts() {
  const dispatch = useDispatch();
  const { products, loading, error, currentPage, totalPages, has_pre, has_next } = useSelector((state) => state.product);

  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchAdminProducts({ page: currentPage }));
  }, [dispatch, currentPage]);

  const handlePageChange = (page) => {
    dispatch(fetchAdminProducts({ page }));
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowModal(true);
  };
  
  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleDelete = (product) => {
    Swal.fire({
      title: '您確定嗎？',
      text: `您將無法還原此操作！您正在刪除 "${product.title}"。`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: '是的，刪除它！'
    }).then(async (result) => { // Make this async
      if (result.isConfirmed) {
        try {
          await dispatch(deleteProduct(product.id)).unwrap(); // Await the thunk
          Swal.fire(
            '已刪除！',
            '您的檔案已被刪除。',
            'success'
          );
        } catch (err) {
          Swal.fire('錯誤', err.message || '刪除失敗', 'error');
        }
      }
    });
  };

  if (loading === 'pending' && !showModal) { // Avoid full page loading when modal is open
    return <div>正在載入產品...</div>;
  }

  if (error) {
    return <div>取得產品時發生錯誤: {error.message}</div>;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h2 fw-bold">管理產品</h2>
        <button onClick={handleCreate} className="btn btn-success">
          建立新產品
        </button>
      </div>
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover table-bordered">
            <thead className="table-light">
              <tr>
                <th scope="col">標題</th>
                <th scope="col">類別</th>
                <th scope="col">價格</th>
                <th scope="col">已啟用</th>
                <th scope="col">操作</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.title}</td>
                  <td>{product.category}</td>
                  <td>${product.price}</td>
                  <td>
                    <span className={`badge ${product.is_enabled ? 'bg-success' : 'bg-danger'}`}>
                      {product.is_enabled ? '是' : '否'}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => handleEdit(product)} className="btn btn-sm btn-outline-primary me-2">編輯</button>
                    <button onClick={() => handleDelete(product)} className="btn btn-sm btn-outline-danger">刪除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Pagination */}
      <nav aria-label="Page navigation">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${!has_pre ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage - 1)} aria-label="Previous">
              <span aria-hidden="true">&laquo;</span>
            </button>
          </li>
          {[...Array(totalPages)].map((_, index) => (
            <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
              <button className="page-link" onClick={() => handlePageChange(index + 1)}>
                {index + 1}
              </button>
            </li>
          ))}
          <li className={`page-item ${!has_next ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)} aria-label="Next">
              <span aria-hidden="true">&raquo;</span>
            </button>
          </li>
        </ul>
      </nav>
      <AdminProductModal show={showModal} onClose={handleCloseModal} product={editingProduct} />
    </div>
  );
}

export default AdminProducts;
