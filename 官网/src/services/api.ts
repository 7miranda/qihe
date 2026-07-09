import http from './http';

// 示例 API 接口
export const userApi = {
  login: (data: { username: string; password: string }) =>
    http.post('/auth/login', data),
  getUserInfo: () => http.get('/user/info'),
};

export const commonApi = {
  getConfig: () => http.get('/config'),
};
