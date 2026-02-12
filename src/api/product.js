import { apiAxios } from './index';

// 來自六角學院的 API Path
const api_path = 'codebloom2';

export const product = {
  /**
   * 取得產品列表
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
   * 取得單一產品
   * @param {string} id - 產品 ID
   * @returns {Promise}
   */
  getProduct(id) {
    return apiAxios.get(`/api/${api_path}/product/${id}`);
  },
};
