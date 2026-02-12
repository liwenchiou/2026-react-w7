import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { createProduct, updateProduct, uploadProductImage } from '../store/slices/productSlice';
import Swal from 'sweetalert2';

function AdminProductModal({ product, show, onClose }) {
  const dispatch = useDispatch();
  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      category: '',
      origin_price: 0,
      price: 0,
      unit: '個', // Default unit
      description: '',
      content: '',
      is_enabled: false, // Default to false
      imageUrl: '',
      imagesUrl: [], // Initialize as an empty array
    }
  });

  const isEditMode = !!product;
  const currentImageUrl = watch('imageUrl'); // Watch for changes in imageUrl
  const currentImagesUrl = watch('imagesUrl'); // Watch for changes in imagesUrl

  useEffect(() => {
    if (show) { // Only reset when modal is shown or product changes
      if (isEditMode) {
        // Ensure is_enabled is a boolean for the checkbox
        reset({ ...product, is_enabled: Boolean(product.is_enabled), imagesUrl: product.imagesUrl || [] });
      } else {
        reset({
          title: '',
          category: '',
          origin_price: 0,
          price: 0,
          unit: '個',
          description: '',
          content: '',
          is_enabled: false,
          imageUrl: '',
          imagesUrl: [],
        });
      }
    }
  }, [product, reset, isEditMode, show]);

  if (!show) {
    return null;
  }

  const onSubmit = async (data) => {
    // Coerce numbers
    data.origin_price = Number(data.origin_price);
    data.price = Number(data.price);
    data.is_enabled = data.is_enabled ? 1 : 0; // Convert boolean to 1 or 0
    data.imagesUrl = data.imagesUrl.filter(url => url); // Remove empty strings from imagesUrl

    try {
      if (isEditMode) {
        await dispatch(updateProduct({ productId: product.id, productData: data })).unwrap();
      } else {
        await dispatch(createProduct(data)).unwrap();
      }
      Swal.fire('成功！', `產品 ${isEditMode ? '已更新' : '已建立'} 成功。`, 'success');
      onClose();
    } catch (err) {
      Swal.fire('錯誤！', err.message?.message || '發生錯誤。', 'error');
    }
  };

  const handleFileUpload = async (event, isMainImage = true, index = -1) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append('file-to-upload', file);

    try {
      const response = await dispatch(uploadProductImage(formData)).unwrap();
      if (response.success) {
        Swal.fire('上傳成功', response.message, 'success');
        if (isMainImage) {
          setValue('imageUrl', response.imageUrl);
        } else if (index !== -1) {
          const newImagesUrl = [...currentImagesUrl];
          newImagesUrl[index] = response.imageUrl;
          setValue('imagesUrl', newImagesUrl);
        } else {
          // Add to additional images if it's a new upload
          setValue('imagesUrl', [...currentImagesUrl, response.imageUrl]);
        }
      } else {
        Swal.fire('上傳失敗', response.message || '檔案上傳失敗', 'error');
      }
    } catch (err) {
      Swal.fire('錯誤', err.message?.message || '檔案上傳失敗', 'error');
    }
  };

  const addImageInput = () => {
    setValue('imagesUrl', [...currentImagesUrl, '']); // Add an empty string for a new input
  };

  const removeImageInput = (index) => {
    const newImagesUrl = currentImagesUrl.filter((_, i) => i !== index);
    setValue('imagesUrl', newImagesUrl);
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
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="price" className="form-label">售價</label>
                      <input id="price" type="number" className={`form-control ${errors.price ? 'is-invalid' : ''}`} {...register('price', { required: '售價為必填欄位', valueAsNumber: true })} />
                      {errors.price && <div className="invalid-feedback">{errors.price.message}</div>}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">產品描述</label>
                    <textarea id="description" className="form-control" rows="3" {...register('description')} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="content" className="form-label">說明內容</label>
                    <textarea id="content" className="form-control" rows="3" {...register('content')} />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="imageUrl" className="form-label">主要圖片網址</label>
                    <input id="imageUrl" className={`form-control mb-2 ${errors.imageUrl ? 'is-invalid' : ''}`} {...register('imageUrl', { required: '主要圖片網址為必填欄位' })} />
                    {errors.imageUrl && <div className="invalid-feedback">{errors.imageUrl.message}</div>}
                    <div className="input-group">
                      <input type="file" id="file-to-upload-main" className="form-control" onChange={(e) => handleFileUpload(e, true)} />
                      <button className="btn btn-outline-secondary" type="button" onClick={() => document.getElementById('file-to-upload-main').click()}>上傳圖片</button>
                    </div>
                    {currentImageUrl && (
                      <div className="mt-2">
                        <p>圖片預覽:</p>
                        <img src={currentImageUrl} alt="主要圖片" className="img-fluid" />
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <h5 className="mb-3">多圖上傳</h5>
                    {currentImagesUrl && currentImagesUrl.map((image, index) => (
                      <div className="mb-3 input-group" key={index}>
                        <input type="text" className="form-control" placeholder="請輸入圖片網址"
                          {...register(`imagesUrl.${index}`)} />
                        <button type="button" className="btn btn-outline-danger" onClick={() => removeImageInput(index)}>移除</button>
                      </div>
                    ))}
                    <button type="button" className="btn btn-outline-primary btn-sm d-block w-100" onClick={addImageInput}>
                      新增圖片
                    </button>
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

