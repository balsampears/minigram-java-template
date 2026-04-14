# MiniGram

基于 [Taro 4](https://docs.taro.zone/) + React + TypeScript 的多端小程序项目，支持微信小程序、抖音小程序与 H5，使用 [Taro UI](https://taro-ui.jd.com/) 作为组件示例。

## 技术栈

| 依赖 | 说明 |
| --- | --- |
| Taro 4.2 | 多端统一开发与构建 |
| React 18 | UI 框架 |
| TypeScript 5 | 类型检查 |
| Webpack 5 | 构建（`@tarojs/webpack5-runner`） |
| Sass | 样式（`src/**/*.scss`） |
| Taro UI 3 | 组件库示例 |
| dayjs | 日期处理（`src/utils`） |

## 环境要求

- Node.js（建议使用当前 LTS）
- 微信/抖音小程序：安装对应开发者工具；将「项目目录」指向本仓库构建产物目录（见下文）

## 快速开始

```bash
npm install
# 或
pnpm install
```

按目标端启动开发（监听编译）：

| 目标 | 命令 |
| --- | --- |
| 微信小程序 | `npm run dev:weapp` |
| 抖音小程序 | `npm run dev:tt` |
| H5 | `npm run dev:h5` |

编译输出目录为 `dist/<端类型>/`，例如微信小程序为 `dist/weapp/`。

- **微信**：用微信开发者工具打开仓库根目录（`project.config.json` 中 `miniprogramRoot` 指向 `./dist/weapp/`）。
- **抖音**：工具中打开项目，根目录需与 `project.tt.json` 中 `miniprogramRoot`（`./dist/tt/`）一致。

修改代码后若未自动刷新，可在开发者工具中重新编译或重启 `dev:*` 命令。

## npm 脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev:weapp` | 微信小程序开发模式（watch） |
| `npm run build:weapp` | 微信小程序生产构建 |
| `npm run dev:tt` | 抖音小程序开发模式（watch） |
| `npm run build:tt` | 抖音小程序生产构建 |
| `npm run dev:h5` | H5 开发模式（watch），默认见终端输出端口 |
| `npm run build:h5` | H5 生产构建 |

## 项目结构

```
config/                 # Taro 构建配置（index / dev / prod）
src/
├── api/                # 网络层
│   ├── request.ts      # 基于 Taro.request 的封装、Token、错误提示
│   ├── demoApi.ts      # 示例接口
│   └── index.ts
├── components/         # 通用组件
├── constants/          # 常量（含 API 基址等）
├── hooks/              # 自定义 Hooks
├── assets/             # 静态资源（如 Tab 图标、占位图）
├── pages/              # 页面（每页一个目录 + index.config.ts）
│   ├── index/          # 主页（Tab）
│   ├── columns/        # 栏目（Tab）
│   ├── news/           # 资讯（Tab）
│   ├── mine/           # 我的（Tab）
│   └── about/          # 关于（非 Tab）
├── utils/              # 工具函数
├── app.tsx             # 应用入口
├── app.config.ts       # 全局配置、页面路由列表
├── app.scss
└── ...
project.config.json   # 微信小程序工程配置
project.tt.json         # 抖音小程序工程配置
global.d.ts             # 全局类型（含 `TARO_APP_*` 等）
```

路径别名：`@/*` 映射到 `src/*`（见 `tsconfig.json`）。当前 Webpack 未同步该别名，页面内引用静态资源请使用相对路径，或在 [`config/index.ts`](config/index.ts) 中自行配置 `mini.webpackChain` 的 `resolve.alias`。

## 底部 Tab 与路由

全局 [`src/app.config.ts`](src/app.config.ts) 已配置 `tabBar` 四个入口：**主页**、**栏目**、**资讯**、**我的**。非 Tab 页面 **关于**（`pages/about/index`）从「我的」页列表进入。

Tab 图标位于 [`src/assets/tab/`](src/assets/tab/)（约 81×81 PNG，未选中为灰色、选中为蓝色占位图），构建时由 [`config/index.ts`](config/index.ts) 的 `copy.patterns` 复制到产物目录 `assets/tab/`，上线前可替换为正式设计稿。在 Tab 页之间跳转请使用 `Taro.switchTab`。

## 新增页面

1. 在 `src/pages/<name>/` 下添加 `index.tsx`、`index.scss`，按需添加 `index.config.ts`（页面级导航栏等）。
2. 在 [`src/app.config.ts`](src/app.config.ts) 的 `pages` 数组中注册页面路径，例如 `'pages/<name>/index'`。
3. 使用 `Taro.navigateTo` / `redirectTo` 等跳转，url 与 `pages` 中路径一致（如 `/pages/about/index`）。

## 环境变量

业务代码中通过 `process.env` 读取的自定义变量需使用 Taro 约定的 **`TARO_APP_` 前缀**，并在 `global.d.ts` 的 `NodeJS.ProcessEnv` 中补充类型（已有 `TARO_APP_API_BASE_URL`、`TARO_APP_ENV` 示例）。

[`src/constants/index.ts`](src/constants/index.ts) 中：

- `TARO_APP_API_BASE_URL`：接口基址，未设置时默认为 `/api`
- `TARO_APP_ENV`：环境标识，未设置时默认为 `development`

具体在本地如何注入（`.env`、CI 环境变量等）请参考 [Taro 环境变量文档](https://docs.taro.zone/docs/env-mode-config)。

## 网络请求

统一使用 [`src/api/request.ts`](src/api/request.ts)：基于 `Taro.request`，自动从本地存储读取 `token` 写入 `Authorization`，失败时 `showToast`，401 时清除 `token`。

```typescript
import { demoApi } from '@/api'

// 示例（需后端提供对应 /demoApi 路由）
const list = await demoApi.getDemoList({ page: 1, size: 10 })
await demoApi.createDemo({ name: '示例' })
await demoApi.updateDemo(1, { name: '更新' })
await demoApi.deleteDemo(1)
```

小程序真机/体验版需在后台配置合法请求域名；H5 开发阶段若存在跨域，需在网关或开发代理侧处理。

## 工具函数

```typescript
import { formatDate, dayjs } from '@/utils'

formatDate(new Date(), 'YYYY-MM-DD HH:mm:ss')
dayjs().add(1, 'day').format('YYYY-MM-DD')
```

## 构建与发布

```bash
npm run build:weapp   # 或 build:tt / build:h5
```

产物位于 `dist/<端类型>/`。小程序端在微信/抖音开发者工具中上传审核；H5 将 `dist/h5/` 部署到静态资源服务器即可（注意配置 `publicPath` 等与线上路径一致，见 `config/index.ts` 中 `h5` 段）。
