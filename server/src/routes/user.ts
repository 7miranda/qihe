import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';

export const userRouter = Router();

// 获取用户信息（需登录）
userRouter.get('/info', authMiddleware, (req: Request, res: Response) => {
  // TODO: 从数据库获取用户信息
  res.json({
    code: 200,
    message: 'ok',
    data: {
      id: '1',
      username: 'admin',
      nickname: '管理员',
      role: 'admin',
    },
  });
});

// 用户列表
userRouter.get('/list', authMiddleware, (_req: Request, res: Response) => {
  // TODO: 从数据库分页查询
  res.json({
    code: 200,
    message: 'ok',
    data: {
      list: [],
      total: 0,
      page: 1,
      pageSize: 20,
      totalPages: 0,
    },
  });
});
