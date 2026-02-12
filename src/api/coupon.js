import { apiAxios } from './index';

// 來自六角學院的 API Path
const api_path = 'codebloom2';

export const coupon = {
  /**
   * 使用優惠券
   * @param {object} data - 優惠券代碼
   * @returns {Promise}
   */
  useCoupon(data) {
    return apiAxios.post(`/api/${api_path}/coupon`, { data });
  },
};
