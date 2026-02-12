import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { fetchProducts, fetchUniqueCategories } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import ProductModal from '../components/ProductModal';

function ProductsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading, error, currentPage, totalPages, has_pre, has_next, uniqueCategories } = useSelector((state) => state.product);
  const cartLoading = useSelector((state) => state.cart.loading);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts({ page, category }));
  }, [dispatch, page, category]);

  useEffect(() => {
    dispatch(fetchUniqueCategories());
  }, [dispatch]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setPage(1);
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeProductModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = async (productId, qty = 1) => {
    if (!isAuthenticated) { // Check authentication
      Swal.fire({
        title: '請先登入',
        text: '加入購物車前請先登入您的帳戶。',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: '前往登入',
        cancelButtonText: '取消',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
      return;
    }

    try {
      await dispatch(addToCart({ productId, qty })).unwrap();
      Swal.fire({
        title: '成功！',
        text: '商品已加入購物車。',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        title: '錯誤！',
        text: err.message || '無法將商品加入購物車。',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  };


  if (loading === 'pending') {
    return <div className="text-center p-8">載入中...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">錯誤: {error.message || '無法取得產品'}</div>;
  }

  return (
    <div className="container p-4">
      <h1 className="h2 fw-bold mb-4">我們的模板</h1>

      <div className="mb-4">
        {uniqueCategories.map((cat) => (
          <button
            key={cat}
            className={`btn ${
              cat === category || (cat === '全部' && category === '') ? 'btn-success' : 'btn-outline-success'
            } me-2`}
            onClick={() => handleCategoryChange(cat === '全部' ? '' : cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card shadow-sm h-100">
              <img src={product.imageUrl} alt={product.title} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
              <div className="card-body d-flex flex-column">
                <h2 className="h5 card-title">{product.title}</h2>
                <p className="card-text text-secondary">${product.price}</p>
                <div className="mt-auto d-flex justify-content-between">
                  <button
                    className="btn btn-primary"
                    onClick={() => openProductModal(product)}
                  >
                    查看詳細資料
                  </button>
                  <button
                    className="btn btn-success"
                    onClick={() => handleAddToCart(product.id)}
                    disabled={cartLoading === 'pending'}
                  >
                    加入購物車
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <nav aria-label="Page navigation" className="d-flex justify-content-center mt-4">
        <ul className="pagination">
          <li className={`page-item ${!has_pre ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={!has_pre}
            >
              上一頁
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
            <li key={pageNumber} className={`page-item ${pageNumber === currentPage ? 'active' : ''}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            </li>
          ))}
          <li className={`page-item ${!has_next ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={!has_next}
            >
              下一頁
            </button>
          </li>
        </ul>
      </nav>

      {showModal && selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={closeProductModal} 
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

export default ProductsPage;
