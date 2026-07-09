import http from './http';

export const userApi = {
  login: (data: { username: string; password: string }) =>
    http.post('/auth/login', data),
  getUserInfo: () => http.get('/user/info'),
};
