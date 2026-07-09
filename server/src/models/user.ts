// 示例数据模型（后续可接入 ORM 如 Prisma / TypeORM）

export interface UserModel {
  id: string;
  username: string;
  passwordHash: string;
  nickname: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: Date;
  updatedAt: Date;
}

// 模拟数据库操作
const users: UserModel[] = [];

export const UserDB = {
  findById: (id: string) => users.find((u) => u.id === id),
  findByUsername: (username: string) => users.find((u) => u.username === username),
  create: (user: UserModel) => {
    users.push(user);
    return user;
  },
  list: (page: number, pageSize: number) => {
    const start = (page - 1) * pageSize;
    return {
      list: users.slice(start, start + pageSize),
      total: users.length,
      page,
      pageSize,
    };
  },
};
