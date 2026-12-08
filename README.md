# Prisma Demo (NestJS + Prisma + MySQL + Swagger)

一个面向前端转全栈学习者的全栈后端实战项目，采用 **NestJS 模块化架构 + Prisma ORM + MySQL + Swagger (OpenAPI 3.0)**，支持直接接入 **Apifox URL 自动同步**。

## 1. 环境准备

1. 复制环境变量模板：
   ```bash
   cp .env.example .env
   ```
2. 启动 MySQL 数据库（若本地未安装 MySQL，可使用 Docker Compose 一键启动）：
   ```bash
   docker compose up -d
   ```
3. 安装依赖、生成 Prisma Client、同步表结构并初始化种子数据：
   ```bash
   npm install
   npm run generate
   npm run migrate:deploy
   npm run seed
   ```

## 2. 启动与接口文档（Apifox 对接）

- **开发模式启动**（默认端口 `4000`，终端会实时打印 Prisma 生成的底层 SQL）：
  ```bash
  npm run dev
  ```
- **Swagger UI 在线文档**：`http://localhost:4000/api-docs`
- **Apifox 自动同步地址（OpenAPI 3.0 JSON）**：`http://localhost:4000/api-docs-json`
  > 在 Apifox 中选择 **「项目设置 / 导入数据」→「URL 导入 / 定时同步」**，填入 `http://localhost:4000/api-docs-json` 即可自动同步所有 RESTful 路由、DTO 入参结构与示例。
- **类型检查与构建**：
  ```bash
  npm run typecheck
  npm run build
  npm start
  ```
- **可视化数据库管理界面**：
  ```bash
  npm run studio
  ```

## 3. RESTful 路由总览

- **Health**：`GET /health`
- **Users**：`GET /users`、`GET /users/stats`（原生 SQL `$queryRaw`）、`GET /users/:id`、`POST /users`、`POST /users/batch`、`PATCH /users/:id`、`DELETE /users/:id`
- **Posts**：`GET /posts`、`GET /posts/:id`、`POST /posts`、`PATCH /posts/:id`、`POST /posts/:id/views`（`$transaction`）、`DELETE /posts/:id`
- **Categories**：`GET /categories`、`POST /categories`、`DELETE /categories/:id`
- **TimePeriods**：`GET /time-periods`、`GET /time-periods/:year/:quarter`、`PUT /time-periods`

本地也可直接用 [test/api/user.http](test/api/user.http) 和 [test/api/post.http](test/api/post.http) 发起请求测试。
