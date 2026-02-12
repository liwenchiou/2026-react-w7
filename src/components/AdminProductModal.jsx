import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { createProduct, updateProduct } from '../store/slices/productSlice';
import Swal from 'sweetalert2';

function AdminProductModal({ product, show, onClose }) {
  const dispatch = useDispatch();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const isEditMode = !!product;

  useEffect(() => {
    if (isEditMode) {
      reset(product);
    } else {
      reset({
        title: '',
        category: '',
        origin_price: 0,
        price: 0,
        unit: 'item',
        description: '',
        content: '',
        is_enabled: 1,
        imageUrl: '',
      });
    }
  }, [product, reset, isEditMode]);

  if (!show) {
    return null;
  }

  const onSubmit = async (data) => {
    // Coerce numbers
    data.origin_price = Number(data.origin_price);
    data.price = Number(data.price);
    data.is_enabled = Number(data.is_enabled);

    try {
      if (isEditMode) {
        await dispatch(updateProduct({ productId: product.id, productData: data })).unwrap();
      } else {
        await dispatch(createProduct(data)).unwrap();
      }
      Swal.fire('成功！', `產品 ${isEditMode ? '已更新' : '已建立'} 成功。`, 'success');
      onClose();
    } catch (err) {
      Swal.fire('錯誤！', err.message || '發生錯誤。', 'error');
    }
  };

  return (
    <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered modal-xl">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title h5">{isEditMode ? '編輯產品' : '建立產品'}</h2>
            <button type="button" className="btn-close" onClick={onClose} aria-label="關閉"></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="row">
                <div className="col-md-8">
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">標題</label>
                    <input id="title" className={`form-control ${errors.title ? 'is-invalid' : ''}`} {...register('title', { required: '標題為必填欄位' })} />
                    {errors.title && <div className="invalid-feedback">{errors.title.message}</div>}
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="category" className="form-label">類別</label>
                      <input id="category" className={`form-control ${errors.category ? 'is-invalid' : ''}`} {...register('category', { required: '類別為必填欄位' })} />
                      {errors.category && <div className="invalid-feedback">{errors.category.message}</div>}
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="unit" className="form-label">單位</label>
                      <input id="unit" className={`form-control ${errors.unit ? 'is-invalid' : ''}`} {...register('unit', { required: '單位為必填欄位' })} />
                      {errors.unit && <div className="invalid-feedback">{errors.unit.message}</div>}
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="origin_price" className="form-label">原價</label>
                      <input id="origin_price" type="number" className={`form-control ${errors.origin_price ? 'is-invalid' : ''}`} {...register('origin_price', { required: '原價為必填欄位', valueAsNumber: true })} />
                      {errors.origin_price && <div className="invalid-feedback">{errors.origin_price.message}</div>}
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="price" className="form-label">售價</label>
                      <input id="price" type="number" className={`form-control ${errors.price ? 'is-invalid' : ''}`} {...register('price', { required: '售價為必填欄位', valueAsNumber: true })} />
                      {errors.price && <div className="invalid-feedback">{errors.price.message}</div>}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">描述</label>
                    <textarea id="description" className="form-control" rows="3" {...register('description')} />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="imageUrl" className="form-label">圖片網址</label>
                    <input id="imageUrl" className={`form-control ${errors.imageUrl ? 'is-invalid' : ''}`} {...register('imageUrl', { required: '圖片網址為必填欄位' })} />
                    {errors.imageUrl && <div className="invalid-feedback">{errors.imageUrl.message}</div>}
                  </div>
                  <div className="form-check">
                    <input id="is_enabled" className="form-check-input" type="checkbox" {...register('is_enabled')} />
                    <label htmlFor="is_enabled" className="form-check-label">是否啟用</label>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={onClose} className="btn btn-secondary">取消</button>
                <button type="submit" className="btn btn-primary">儲存</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProductModal;

