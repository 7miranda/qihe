# 契合 — 产品官网 & APP

## 📁 项目结构

```
qihe/
├── 官网/          # 产品官网（React + Vite + TypeScript）
├── APP/           # 移动端 APP（React Native + TypeScript）
├── shared/        # 共享代码库（类型、工具、常量）
├── server/        # 后端服务（Node.js + Express + TypeScript）
└── package.json   # Monorepo 根配置
```

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 官网开发
```bash
npm run web:dev
```

### APP 开发
```bash
npm run app:ios      # iOS
npm run app:android  # Android
```

### 后端开发
```bash
npm run server:dev
```

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| 产品官网 | React 18 + Vite + TypeScript |
| 移动 APP | React Native + TypeScript |
| 后端服务 | Node.js + Express + TypeScript |
| 共享库 | TypeScript |
| 代码规范 | ESLint + Prettier |
