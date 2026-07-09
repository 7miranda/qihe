// 通用类型定义

export interface User {
  id: string;
  username: string;
  avatar?: string;
  email?: string;
  role: 'admin' | 'user';
}

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginationResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}
