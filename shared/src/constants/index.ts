// 全局常量

export const APP_NAME = '契合';

export const API_PATHS = {
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGOUT: '/auth/logout',
  USER_INFO: '/user/info',
  USER_LIST: '/user/list',
} as const;

export const STORAGE_KEYS = {
  TOKEN: 'qihe_token',
  USER: 'qihe_user',
  SETTINGS: 'qihe_settings',
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
} as const;
