import { apiAxios } from './index';

// 來自六角學院的 API Path
const api_path = 'codebloom2';

export const cart = {
  /**
   * 取得購物車內容
   * @returns {Promise}
   */
  getCart() {
    return apiAxios.get(`/api/${api_path}/cart`);
  },
  /**
   * 加入購物車
   * @param {object} data - 包含產品 ID 和數量的物件
   * @returns {Promise}
   */
  addToCart(data) {
    return apiAxios.post(`/api/${api_path}/cart`, { data });
  },
  /**
   * 更新購物車商品數量
   * @param {string} id - 購物車商品 ID
   * @param {object} data - 包含產品 ID 和數量的物件
   * @returns {Promise}
   */
  updateCart(id, data) {
    return apiAxios.put(`/api/${api_path}/cart/${id}`, { data });
  },
  /**
   * 清空購物車
   * @returns {Promise}
   */
  clearCart() {
    return apiAxios.delete(`/api/${api_path}/carts`);
  },
  /**
   * 刪除單一購物車商品
   * @param {string} id - 購物車商品 ID
   * @returns {Promise}
   */
  deleteCartItem(id) {
    return apiAxios.delete(`/api/${api_path}/cart/${id}`);
  },
};
