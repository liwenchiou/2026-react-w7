import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartItemCount = cartItems.length;
  const { isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <header className="bg-white shadow-sm">
      <div className="container d-flex justify-content-between align-items-center py-4">
        <Link to="/" className="fs-2 fw-bold text-primary text-decoration-none">
          CodeBloom
        </Link>
        <nav>
          <Link to="/products" className="text-secondary text-decoration-none me-3">
            產品
          </Link>
          {isAuthenticated && (
            <Link to="/admin" className="text-secondary text-decoration-none me-3">
              管理員
            </Link>
          )}
        </nav>
        <div className="d-flex align-items-center">
          {isAuthenticated && isAdminPage ? (
            <Link to="/" className="btn btn-outline-primary me-3">
              回到前台
            </Link>
          ) : (
            !isAuthenticated && (
              <Link to="/login" className="text-secondary text-decoration-none me-3">
                登入
              </Link>
            )
          )}
          <Link to="/cart" className="position-relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-cart-fill text-secondary" viewBox="0 0 16 16">
              <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
            </svg>
            {cartItemCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartItemCount}
                <span className="visually-hidden">購物車中的商品</span>
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
