import { apiAxios } from './index';

// 來自六角學院的 API Path
const api_path = 'codebloom2';

export const order = {
  /**
   * 建立訂單
   * @param {object} data - 訂單資訊
   * @returns {Promise}
   */
  createOrder(data) {
    return apiAxios.post(`/api/${api_path}/order`, { data });
  },
  /**
   * 取得單一訂單
   * @param {string} id - 訂單 ID
   * @returns {Promise}
   */
  getOrder(id) {
    return apiAxios.get(`/api/${api_path}/order/${id}`);
  },
  /**
   * 支付訂單
   * @param {string} id - 訂單 ID
   * @returns {Promise}
   */
  payOrder(id) {
    return apiAxios.post(`/api/${api_path}/pay/${id}`);
  },
};
