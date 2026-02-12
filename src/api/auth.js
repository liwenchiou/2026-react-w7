import { apiAxios } from './index';

export const auth = {
  /**
   * 使用者登入
   * @param {object} userData - 包含使用者帳號和密碼的物件
   * @returns {Promise}
   */
  signIn(userData) {
    return apiAxios.post('/admin/signin', userData);
  },
  /**
   * 使用者登出
   * @returns {Promise}
   */
  signOut() {
    return apiAxios.post('/admin/signout');
  },
  /**
   * 檢查使用者登入狀態
   * @returns {Promise}
   */
  check() {
    return apiAxios.post('/api/user/check');
  },
};
