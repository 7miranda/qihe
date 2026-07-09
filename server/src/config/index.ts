// 环境变量配置
export default {
  port: parseInt(process.env.PORT || '4000', 10),
  jwtSecret: process.env.JWT_SECRET || 'qihe-dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  dbUrl: process.env.DB_URL || '',
};
