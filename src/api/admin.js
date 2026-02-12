import { apiAxios } from './index';

// 來自六角學院的 API Path
const api_path = 'codebloom2';

export const admin = {
  /**
   * 管理者：取得產品列表
   * @param {number} page - 頁碼
   * @returns {Promise}
   */
  getProducts(page = 1) {
    return apiAxios.get(`/api/${api_path}/admin/products?page=${page}`);
  },
  /**
   * 管理者：新增產品
   * @param {object} data - 產品資料
   * @returns {Promise}
   */
  createProduct(data) {
    return apiAxios.post(`/api/${api_path}/admin/product`, { data });
  },
  /**
   * 管理者：更新產品
   * @param {string} id - 產品 ID
   * @param {object} data - 產品資料
   * @returns {Promise}
   */
  updateProduct(id, data) {
    return apiAxios.put(`/api/${api_path}/admin/product/${id}`, { data });
  },
  /**
   * 管理者：刪除產品
   * @param {string} id - 產品 ID
   * @returns {Promise}
   */
  deleteProduct(id) {
    return apiAxios.delete(`/api/${api_path}/admin/product/${id}`);
  },
  // Admin Orders
  /**
   * 管理者：取得訂單列表
   * @param {number} page - 頁碼
   * @returns {Promise}
   */
  getOrders(page = 1) {
    return apiAxios.get(`/api/${api_path}/admin/orders?page=${page}`);
  },
  /**
   * 管理者：更新訂單
   * @param {string} id - 訂單 ID
   * @param {object} data - 訂單資料
   * @returns {Promise}
   */
  updateOrder(id, data) {
    return apiAxios.put(`/api/${api_path}/admin/order/${id}`, { data });
  },
  /**
   * 管理者：刪除訂單
   * @param {string} id - 訂單 ID
   * @returns {Promise}
   */
  deleteOrder(id) {
    return apiAxios.delete(`/api/${api_path}/admin/order/${id}`);
  },
  // Admin Coupons
  /**
   * 管理者：取得優惠券列表
   * @param {number} page - 頁碼
   * @returns {Promise}
   */
  getCoupons(page = 1) {
    return apiAxios.get(`/api/${api_path}/admin/coupons?page=${page}`);
  },
  /**
   * 管理者：新增優惠券
   * @param {object} data - 優惠券資料
   * @returns {Promise}
   */
  createCoupon(data) {
    return apiAxios.post(`/api/${api_path}/admin/coupon`, { data });
  },
  /**
   * 管理者：更新優惠券
   * @param {string} id - 優惠券 ID
   * @param {object} data - 優惠券資料
   * @returns {Promise}
   */
  updateCoupon(id, data) {
    return apiAxios.put(`/api/${api_path}/admin/coupon/${id}`, { data });
  },
  /**
   * 管理者：刪除優惠券
   * @param {string} id - 優惠券 ID
   * @returns {Promise}
   */
  deleteCoupon(id) {
    return apiAxios.delete(`/api/${api_path}/admin/coupon/${id}`);
  },
  // Admin Articles
  /**
   * 管理者：取得文章列表
   * @param {number} page - 頁碼
   * @returns {Promise}
   */
  getArticles(page = 1) {
    return apiAxios.get(`/api/${api_path}/admin/articles?page=${page}`);
  },
  /**
   * 管理者：新增文章
   * @param {object} data - 文章資料
   * @returns {Promise}
   */
  createArticle(data) {
    return apiAxios.post(`/api/${api_path}/admin/article`, { data });
  },
  /**
   * 管理者：更新文章
   * @param {string} id - 文章 ID
   * @param {object} data - 文章資料
   * @returns {Promise}
   */
  updateArticle(id, data) {
    return apiAxios.put(`/api/${api_path}/admin/article/${id}`, { data });
  },
  /**
   * 管理者：刪除文章
   * @param {string} id - 文章 ID
   * @returns {Promise}
   */
  deleteArticle(id) {
    return apiAxios.delete(`/api/${api_path}/admin/article/${id}`);
  },
};
