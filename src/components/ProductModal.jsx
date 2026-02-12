
import React, { useState } from 'react';

function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title h5">{product.title}</h2>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="關閉"
            ></button>
          </div>
          <div className="modal-body">
            <img src={product.imageUrl} alt={product.title} className="img-fluid mb-3 rounded" />
            <p className="text-muted">{product.description}</p>
            <p className="h4 text-primary">${product.price}</p>
          </div>
          <div className="modal-footer">
            <div className="d-flex align-items-center">
              <label htmlFor="quantity" className="me-2">數量：</label>
              <input
                type="number"
                id="quantity"
                min="1"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="form-control"
                style={{ width: '80px' }}
              />
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onAddToCart(product.id, qty);
                onClose(); // Close modal after adding to cart
              }}
            >
              加入購物車
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
