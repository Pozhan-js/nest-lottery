# 抽奖系统 NestJS 后端

基于 NestJS + Prisma 的抽奖系统后端，提供登录鉴权、角色管理、奖品管理、参与人员管理等功能。

## 技术栈

- **框架**: NestJS 11
- **ORM**: Prisma 6
- **鉴权**: JWT + Passport
- **校验**: class-validator + class-transformer
- **数据库**: SQLite（开发）/ PostgreSQL（生产推荐）

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 配置环境变量

复制 `.env.example` 为 `.env` 并修改：

```bash
cp .env.example .env
```

主要配置项：

- `DATABASE_URL`: 数据库连接（SQLite 示例：`file:./dev.db`）
- `JWT_SECRET`: JWT 密钥（生产环境务必修改）
- `PORT`: 服务端口（默认 3000）

### 数据库迁移与种子

```bash
# 生成 Prisma Client
pnpm run db:generate

# 执行迁移
pnpm run db:migrate

# 初始化数据（可选：创建 admin 用户及预置角色）
pnpm run db:seed
```

默认管理员账号：`admin` / `admin123`

### 启动服务

```bash
# 开发模式
pnpm run start:dev

# 生产模式
pnpm run start:prod
```

## API 文档

启动服务后访问：`http://localhost:3000/api`

## 接口说明

| 模块 | 路径 | 说明 |
|------|------|------|
| 登录鉴权 | `POST /auth/login` | 用户登录，返回 JWT |
| 用户管理 | `GET/POST/PATCH/DELETE /users` | 用户 CRUD（需 admin 角色） |
| 角色管理 | `GET/POST/PATCH/DELETE /roles` | 角色 CRUD |
| 奖品管理 | `GET/POST/PATCH/DELETE /prizes` | 奖品 CRUD |
| 参与人员 | `GET/POST/PATCH/DELETE /participants` | 参与人员 CRUD |

除登录接口外，其他接口均需在请求头携带 `Authorization: Bearer <token>`。

## 角色权限

| 角色 | 权限 |
|------|------|
| admin | 全部操作 |
| operator | 用户/角色查看、奖品/参与人员 CRUD |
| viewer | 仅查看 |

## 项目结构

```
src/
├── auth/            # 登录鉴权
├── users/           # 用户管理
├── roles/           # 角色管理
├── prizes/          # 抽奖奖品管理
├── participants/    # 抽奖人员管理
├── common/          # 公共装饰器、守卫、过滤器
├── prisma/          # 数据库服务
└── main.ts
```

## 测试

```bash
# 单元测试
pnpm run test

# E2E 测试
pnpm run test:e2e

# 覆盖率
pnpm run test:cov
```

## License

UNLICENSED
