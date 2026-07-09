import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';

export const authRouter = Router();

// 登录
authRouter.post('/login', (req: Request, res: Response) => {
  const { username, password } = req.body;

  // TODO: 对接数据库验证
  if (!username || !password) {
    return res.status(400).json({ code: 400, message: '用户名和密码不能为空' });
  }

  const token = jwt.sign({ username, role: 'user' }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });

  res.json({
    code: 200,
    message: '登录成功',
    data: { token, user: { id: '1', username } },
  });
});

// 登出
authRouter.post('/logout', (_req: Request, res: Response) => {
  res.json({ code: 200, message: '已登出', data: null });
});
