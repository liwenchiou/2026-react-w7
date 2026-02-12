import { apiAxios } from './index';

// 來自六角學院的 API Path
const api_path = import.meta.env.VITE_APP_API_PATH;

export const product = {
  /**
   * 取得產品列表 (所有產品，包括未啟用)
   * @param {number} page - 頁碼
   * @returns {Promise}
   */
  getAdminProducts(page = 1) {
    return apiAxios.get(`/api/${api_path}/admin/products?page=${page}`);
  },
  /**
   * 取得單一產品 (管理員視圖)
   * @param {string} id - 產品 ID
   * @returns {Promise}
   */
  getAdminProduct(id) {
    return apiAxios.get(`/api/${api_path}/admin/product/${id}`);
  },
  /**
   * 新增產品
   * @param {object} data - 產品資料
   * @returns {Promise}
   */
  addProduct(data) {
    return apiAxios.post(`/api/${api_path}/admin/product`, { data });
  },
  /**
   * 更新產品
   * @param {string} id - 產品 ID
   * @param {object} data - 產品資料
   * @returns {Promise}
   */
  updateProduct(id, data) {
    return apiAxios.put(`/api/${api_path}/admin/product/${id}`, { data });
  },
  /**
   * 刪除產品
   * @param {string} id - 產品 ID
   * @returns {Promise}
   */
  deleteProduct(id) {
    return apiAxios.delete(`/api/${api_path}/admin/product/${id}`);
  },
  /**
   * 上傳圖片
   * @param {FormData} formData - 包含圖片檔案的 FormData
   * @returns {Promise}
   */
  uploadImage(formData) {
    return apiAxios.post(`/api/${api_path}/admin/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  /**
   * 取得產品列表 (前台所有產品，只顯示已啟用)
   * @param {number} page - 頁碼
   * @param {string} category - 產品類別 (選填)
   * @returns {Promise}
   */
  getProducts(page = 1, category = '') {
    let url = `/api/${api_path}/products?page=${page}`;
    if (category) {
      url += `&category=${category}`;
    }
    return apiAxios.get(url);
  },
  /**
   * 取得單一產品 (前台)
   * @param {string} id - 產品 ID
   * @returns {Promise}
   */
  getProduct(id) {
    return apiAxios.get(`/api/${api_path}/product/${id}`);
  },
};
