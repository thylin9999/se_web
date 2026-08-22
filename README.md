
## Features

- ⚡️ [Vue 3](https://github.com/vuejs/core), [Vite](https://github.com/vitejs/vite), [pnpm](https://pnpm.io/), [esbuild](https://github.com/evanw/esbuild) - born with fastness

- 🗂 [File based routing](./src/pages)

- 📦 [Components auto importing](./src/components)

- 🍍 [State Management via Pinia](https://pinia.vuejs.org/)

- 📑 [Layout system](./src/layouts)

- 📲 [PWA](https://github.com/antfu/vite-plugin-pwa)

- 🎨 [UnoCSS](https://github.com/antfu/unocss) - the instant on-demand atomic CSS engine

- 😃 [Use icons from any icon sets with classes](https://github.com/antfu/unocss/tree/main/packages/preset-icons)

- 🔎 [Component Preview](https://github.com/johnsoncodehk/vite-plugin-vue-component-preview)

- 🔥 Use the [new `<script setup>` syntax](https://github.com/vuejs/rfcs/pull/227)

- 📥 [APIs auto importing](https://github.com/antfu/unplugin-auto-import) - use Composition API and others directly

- 🖨 Static-site generation (SSG) via [vite-ssg](https://github.com/antfu/vite-ssg)

- 🦔 Critical CSS via [critters](https://github.com/GoogleChromeLabs/critters)

- 🔤 [Webfont self-hosting](https://github.com/feat-agency/vite-plugin-webfont-dl)

- 🦾 TypeScript, of course

- ⚙️ Unit Testing with [Vitest](https://github.com/vitest-dev/vitest), E2E Testing with [Cypress](https://cypress.io/) on [GitHub Actions](https://github.com/features/actions)

- ☁️ Deploy on Netlify, zero-config

<br>

## Pre-packed

### UI Frameworks

- [UnoCSS](https://github.com/antfu/unocss) - The instant on-demand atomic CSS engine.

### Icons

- [Iconify](https://iconify.design) - use icons from any icon sets [🔍Icônes](https://icones.netlify.app/)
- [Pure CSS Icons via UnoCSS](https://github.com/antfu/unocss/tree/main/packages/preset-icons)

### Plugins

- [Vue Router](https://github.com/vuejs/router)
  - [`vite-plugin-pages`](https://github.com/hannoeru/vite-plugin-pages) - file system based routing
  - [`vite-plugin-vue-layouts`](https://github.com/JohnCampionJr/vite-plugin-vue-layouts) - layouts for pages
- [Pinia](https://pinia.vuejs.org) - Intuitive, type safe, light and flexible Store for Vue using the composition api
- [`unplugin-vue-components`](https://github.com/antfu/unplugin-vue-components) - components auto import
- [`unplugin-auto-import`](https://github.com/antfu/unplugin-auto-import) - Directly use Vue Composition API and others without importing
- [`unplugin-vue-macros`](https://github.com/sxzz/unplugin-vue-macros) - Explore and extend more macros and syntax sugar to Vue.
- [`vite-plugin-pwa`](https://github.com/antfu/vite-plugin-pwa) - PWA
- [`vite-plugin-vue-component-preview`](https://github.com/johnsoncodehk/vite-plugin-vue-component-preview) - Preview single component in VSCode
- [VueUse](https://github.com/antfu/vueuse) - collection of useful composition APIs
- [`vite-ssg-sitemap`](https://github.com/jbaubree/vite-ssg-sitemap) - Sitemap generator
- [`@vueuse/head`](https://github.com/vueuse/head) - manipulate document head reactively
- [`vite-plugin-webfont-dl`](https://github.com/feat-agency/vite-plugin-webfont-dl) - Zero-config webfont (Google Fonts) downloader and injector to improve website's performance.
- [`vite-plugin-vue-devtools`](https://github.com/webfansplz/vite-plugin-vue-devtools) - Designed to enhance the Vue developer experience.

### Coding Style

- Use Composition API with [`<script setup>` SFC syntax](https://github.com/vuejs/rfcs/pull/227)
- [ESLint](https://eslint.org/) with [@antfu/eslint-config](https://github.com/antfu/eslint-config), single quotes, no semi.

### Dev tools

- [TypeScript](https://www.typescriptlang.org/)
- [Vitest](https://github.com/vitest-dev/vitest) - Unit testing powered by Vite
- [Cypress](https://cypress.io/) - E2E testing
- [pnpm](https://pnpm.js.org/) - fast, disk space efficient package manager
- [`vite-ssg`](https://github.com/antfu/vite-ssg) - Static-site generation
  - [critters](https://github.com/GoogleChromeLabs/critters) - Critical CSS
- [Netlify](https://www.netlify.com/) - zero-config deployment
- [VS Code Extensions](./.vscode/extensions.json)
  - [Vite](https://marketplace.visualstudio.com/items?itemName=antfu.vite) - Fire up Vite server automatically
  - [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) - Vue 3 `<script setup>` IDE support
  - [Iconify IntelliSense](https://marketplace.visualstudio.com/items?itemName=antfu.iconify) - Icon inline display and autocomplete
  - [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

## Variations

As this template is strongly opinionated, the following provides a curated list for community-maintained variations with different preferences and feature sets. Check them out as well. PR to add yours is also welcome!

###### Official

- [vitesse-lite](https://github.com/antfu/vitesse-lite) - Lightweight version of Vitesse
- [vitesse-nuxt3](https://github.com/antfu/vitesse-nuxt3) - Vitesse for Nuxt 3
- [vitesse-nuxt-bridge](https://github.com/antfu/vitesse-nuxt-bridge) - Vitesse for Nuxt 2 with Bridge
- [vitesse-webext](https://github.com/antfu/vitesse-webext) - WebExtension Vite starter template

###### Community

- [vitesse-ssr-template](https://github.com/frandiox/vitesse-ssr-template) by [@frandiox](https://github.com/frandiox) - Vitesse with SSR
- [vitailse](https://github.com/zynth17/vitailse) by [@zynth17](https://github.com/zynth17) - Like Vitesse but with TailwindCSS
- [vitesse-modernized-chrome-ext](https://github.com/xiaoluoboding/vitesse-modernized-chrome-ext) by [@xiaoluoboding](https://github.com/xiaoluoboding) - ⚡️ Modernized Chrome Extension Manifest V3 Vite Starter Template
- [vitesse-stackter-clean-architect](https://github.com/shamscorner/vitesse-stackter-clean-architect) by [@shamscorner](https://github.com/shamscorner) - A modular clean architecture pattern in vitesse template
- [vitesse-enterprise](https://github.com/FranciscoKloganB/vitesse-enterprise) by [@FranciscoKloganB](https://github.com/FranciscoKloganB) - Consistent coding styles regardless of team-size.
- [vitecamp](https://github.com/nekobc1998923/vitecamp) by [@nekobc1998923](https://github.com/nekobc1998923) - Like Vitesse but without SSG/SSR/File based routing, includes Element Plus
- [vitesse-h5](https://github.com/YunYouJun/vitesse-h5) by [@YunYouJun](https://github.com/YunYouJun) - Vitesse for Mobile
- [bat](https://github.com/olgam4/bat) by [@olgam4](https://github.com/olgam4) - Vitesse for SolidJS
- [vitesse-solid](https://github.com/xbmlz/vitesse-solid) by [@xbmlz](https://github.com/xbmlz) - Vitesse for SolidJS, build with [`SolidStart`](https://start.solidjs.com/), includes [UnoCSS](https://github.com/unocss/unocss) and [HopeUI](https://hope-ui.com/).

## Try it now

> Vitesse requires Node >=14.18

## Checklist

When you use this template, try follow the checklist to update your info properly

- [ ] Change the author name in `LICENSE`
- [ ] Change the title in `App.vue`
- [ ] Change the hostname in `vite.config.ts`
- [ ] Change the favicon in `public`
- [ ] Remove the `.github` folder which contains the funding info
- [ ] Clean up the READMEs and remove routes

And, enjoy :)

## Usage

### Development

Just run and visit <http://localhost:3333>

```bash
pnpm start
```

### Build

To build the App, run

```bash
pnpm build
```

And you will see the generated file in `dist` that ready to be served.

---

# 富融金融 · 项目架构与接口文档

本文档基于当前仓库实际代码整理，覆盖：

- 后台 Admin（Laravel 6 + laravel-admin）一级 / 二级目录
- H5 客户端全部界面目录与功能
- 客户端对接的全部 HTTP 接口

本地联调关系：

```text
H5 客户端 (vueh5)     http://localhost:3333
        │  POST /api/*
        ▼
Stock API             http://127.0.0.1:8000
        │  读写业务库 hongfu
        ▼
MySQL + Redis         127.0.0.1:3306 / 6379
        ▲
Admin 后台            http://127.0.0.1:8001/hongfu
```

| 端 | 仓库路径 | 技术栈 | 默认地址 |
| --- | --- | --- | --- |
| H5 客户端 | `vueh5`（本仓库） | Vue 3 + Vite + Pinia + Vant + UnoCSS | `http://localhost:3333` |
| 业务 API | `newmark/stock` | Laravel 6 | `http://127.0.0.1:8000` |
| 管理后台 | `newmark/admin` | Laravel 6 + laravel-admin | `http://127.0.0.1:8001/hongfu` |

H5 请求统一走 `src/common/apiLines.ts` 中的当前线路；开发环境默认 `VITE_API_URL`，可在登录页 / 首页 / 个人中心切换线路。请求头带 `token`（登录后），响应体约定：

```json
{ "code": 200, "msg": "操作成功", "data": {} }
```

- `code === 200`：成功
- `code === 8888`：登录失效，清 token 并跳首页
- `code !== 200`：Toast 展示 `msg`

---

## 一、Admin 后台架构

后台入口前缀由 `.env` 的 `ADMIN_ROUTE_PREFIX` 控制，当前为 `hongfu`。
登录地址：`/hongfu/auth/login`。
后台业务路由定义在 `app/Admin/routes.php`。

### 1.1 一级目录（`newmark/admin/`）

| 一级目录 / 文件 | 作用 |
| --- | --- |
| `app/` | 业务代码：模型、控制器、中间件、定时任务、laravel-admin 扩展 |
| `bootstrap/` | Laravel 启动引导 |
| `config/` | 配置：数据库、admin、RSA、验证码、队列、语言等 |
| `database/` | migrations / seeds / factories |
| `public/` | Web 根目录：`index.php`、静态资源、`uploads`、`vendor`（AdminLTE） |
| `resources/` | 视图、语言包、前端资源（js/sass） |
| `routes/` | Laravel 原生路由：`web.php`、`api.php`、`console.php` |
| `storage/` | 日志、缓存、session、编译视图 |
| `tests/` | PHPUnit 测试 |
| `vendor/` | Composer 依赖（含 `encore/laravel-admin`） |
| `artisan` | Artisan 命令入口 |
| `server.php` | `php artisan serve` 使用的内置服务器入口 |
| `composer.json` | PHP 依赖 |

### 1.2 二级目录（核心）

#### `app/`

| 二级 | 说明 |
| --- | --- |
| `app/Admin/` | laravel-admin 后台扩展：路由、控制器、登录、上传 |
| `app/Http/` | HTTP 层：H5 同款 API 控制器、中间件、Kernel |
| `app/Console/` | 定时任务与 Artisan 命令 |
| `app/Events/` | 领域事件（如下单） |
| `app/Listeners/` | 事件监听（订单状态、账变） |
| `app/Exceptions/` | 异常处理、UEditor |
| `app/Function/` | 全局函数 `function.php`、常量 `const.php` |
| `app/Model/` | 部分旧电商/会员模型（遗留） |
| `app/Providers/` | 服务提供者、自定义用户认证 |
| `app/*.php` | Eloquent 业务模型（用户、订单、充值、房间、奖期等） |

#### `app/Admin/`

| 二级 | 说明 |
| --- | --- |
| `Controllers/` | 后台各业务控制器（见 1.3） |
| `Action/` | 自定义 Grid Action |
| `Exceptions/` | 后台异常 |
| `routes.php` | **后台菜单对应的全部 resource 路由** |
| `bootstrap.php` | laravel-admin 启动 |

#### `app/Http/`

| 二级 | 说明 |
| --- | --- |
| `Controllers/` | `UserController`（注册登录）、`UserLoginedController`（已登录接口）、`BetController`、`InvestController`、`HomeController`、`Auth/*` |
| `Middleware/` | CORS 不在 admin 侧；含在线检测、语言、CSRF、鉴权 |
| `Kernel.php` | 中间件分组 `web` / `api` |

#### `app/Console/`

| 二级 | 说明 |
| --- | --- |
| `Commands/All.php` | `run:all` 常驻定时器（依赖 Swoole） |
| `Commands/GenIssue.php` | `generate:issue` 生成奖期 |
| `Commands/BatchOpen.php` | `batch:open` 批量开奖 |
| `Commands/OpenBetResult.php` | `open:bet` 补开奖 |
| `Commands/UpdateInvestStatus.php` | `update:invest` 定期到期状态 |
| `Commands/ClearProfit.php` | `clear:profit` 清昨日盈亏 |
| `Kernel.php` | Laravel schedule（当前为空，线上靠 `run:all`） |

#### `config/`（常用）

| 文件 | 说明 |
| --- | --- |
| `admin.php` | laravel-admin：路由前缀、用户表 `admin_users`、中间件 |
| `database.php` | 默认 `mysql`（hongfu）+ 独立连接 `admin`（商户库） |
| `rsa.php` | 登录/改密 RSA 公钥 |
| `captcha.php` | 图形验证码 |
| `language.php` | 多语言 |

#### `resources/`

| 二级 | 说明 |
| --- | --- |
| `views/` | Blade；含覆盖的 google-authenticator 登录页 |
| `lang/` | 后台中英繁文案 |
| `js/` `sass/` | 旧资源 |

#### `public/`

| 二级 | 说明 |
| --- | --- |
| `js/rsa/` | 登录 RSA 加密脚本 |
| `vendor/` | AdminLTE / laravel-admin 静态文件 |
| `uploads/` | 上传文件 |
| `log/` | 登录/注册明文日志（历史遗留） |

### 1.3 后台功能模块（对应 `app/Admin/routes.php`）

路由前缀：`/{ADMIN_ROUTE_PREFIX}`，如 `/hongfu/...`。
除特别说明外均为 laravel-admin `resource`（列表 / 新建 / 编辑 / 删除）。

| URI | 控制器 | 功能 |
| --- | --- | --- |
| `/`、`/report` | `ReportController` | 全局报表（充值/提现/在线等） |
| `/member` | `MemberController` | 真实会员列表、改密、余额 |
| `/member-tuohao` | `MemberTuohaoController` | 虚拟号 / 托号管理 |
| `/user-levels` | `UserLevelController` | 会员等级与门槛 |
| `/agent` | `AgentController` | 代理列表 |
| `/card` | `CardController` | 用户银行卡 |
| `/wallet` | `WalletController` | 数字钱包 |
| `/recharge` | `RechargeRecordController` | 充值审核（通过会扣商户额度并入账） |
| `/withdraw-record` | `WithdrawRecordsController` | 提现审核 |
| `/gift-moneys` | `GiftMoneyController` | 人工加减款 |
| `/balance-record` | `BalanceRecordController` | 资金账变 |
| `/invest-record` | `InvestRecordController` | 定期（余额宝）记录 |
| `/order-record` | `OrderRecordController` | 交易注单 |
| `/issues` | `IssuesController` | 开奖 / 奖期记录 |
| `/room` | `RoomController` | 交易大厅（仓位） |
| `/play-way` | `PlayWayController` | 玩法与赔率 |
| `/carousel` | `CarouselController` | 首页轮播 |
| `/notice` | `NoticeController` | 跑马灯 |
| `/system-notice` | `SystemNoticeController` | 网站公告 |
| `/info` | `InfoController` | 资讯 |
| `/advertising_board` | `AdvertisingBoardController` | 首页广告牌弹窗 |
| `/system` | `SystemController` | 系统基础配置（汇率、限额、客服链接等） |
| `/merchant-system` | `MerchantSystemController` | 商户配置 |
| `/admin-whitelists` | `AdminWhitelistController` | 后台登录 IP 白名单 |
| `/auth/users` | `UserController` | 后台管理员账号 |
| `/auth/roles` | `RoleController` | 角色 |
| `/auth/permissions` | `PermissionController` | 权限 |
| `/auth/menu` | `MenuController` | 菜单 |
| `/auth/logs` | `MyLogController` | 操作日志 |
| `/message-tos` | `MessageTosController` | 站内消息已读 |
| `POST /upload` | `HomeController@upload` | 文件上传 |
| `GET /backNotice` | `HomeController@backNotice` | 后台顶部轮询：待审充值/提现、在线人数、商户额度 |
| `POST /room/flush` | `RoomController@flushCache` | 刷新交易大厅缓存 |

后台登录扩展：`AuthController`（谷歌验证码、可选 RSA 传输、白名单）。

### 1.4 后台定时脚本（与 H5 下单/开奖相关）

| 命令 | 原逻辑用途 |
| --- | --- |
| `php artisan run:all` | Swoole 常驻：每分钟 `batch:open`；每 5 分钟 `open:bet`；23:30 `generate:issue`；00:00 `clear:profit`；其余分钟 `update:invest` |
| `php artisan generate:issue {0\|1}` | 生成当天/次日奖期 |
| `php artisan batch:open` | 对已到期未结算注单开奖入账 |
| `php artisan open:bet` | 超时未开奖补结算 |

---

## 二、H5 客户端界面目录与功能

路由由 `vite-plugin-pages` 按 `src/pages` 文件生成。
布局由 `vite-plugin-vue-layouts` 读取页面底部 `<route meta.layout>`。

### 2.1 `src/` 一级结构

| 目录 | 作用 |
| --- | --- |
| `pages/` | 全部页面（即路由） |
| `layouts/` | `default`（带底栏）、`auth`（登录注册）、`user`（内页 NavBar）、`404` |
| `api/` | 接口封装 |
| `components/` | 全局组件：底栏、顶栏、线路切换、验证码、公告弹窗、空数据、头像 |
| `stores/` | Pinia：`user`（资料/余额）、`common`（configs） |
| `common/` | 常量、Token、权限拦截、API 线路、手机区号 |
| `utils/` | axios 封装、storage、校验、图表 |
| `hooks/` | `useGlobalData`、`useNewWindow` |
| `assets/` | 图片、样式 |
| `config/` | 环境、px 转 vw |
| `enums/` | HTTP Content-Type |
| `types/` | TS 类型 |

### 2.2 布局与底栏

| 布局 | 文件 | 使用场景 |
| --- | --- | --- |
| `default` | `layouts/default.vue` | 首页 / 交易 / 新闻 / 我的，带 `NavFooter` |
| `auth` | `layouts/auth.vue` | 登录、注册，含 API 线路切换 |
| `user` | `layouts/user.vue` | 个人中心子页、记录、入金出金等 |
| `404` | `layouts/404.vue` | 404 |

底部 Tab（`components/NavFooter.vue`）：

| Tab | 路由 | 功能 |
| --- | --- | --- |
| 主頁 | `/` | 首页 |
| 交易 | `/trade` | 仓位列表 |
| 客服 | `/customer` | 实际跳转 `configs.kefu_link2` 外链 |
| 新聞 | `/zixun` | iframe 加载 `configs.zixun_link` |
| 我的 | `/my` | 个人中心 |

未登录白名单（`src/common/permission.ts`）：`/auth/login`、`/auth/register`、`/404`、`/verify`。其余路由无 token 会跳登录。

### 2.3 页面目录与功能（按模块）

#### 入口 / 通用

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/` | `pages/index.vue` | 入口，渲染首页 |
| `/404` | `pages/404.vue` | 404 |
| `/verify` | `pages/verify/index.vue` | 滑块/图形验证（每天首次进首页可能跳转） |
| `/maintain` | `pages/maintain/index.vue` | App 下载维护中占位 |
| `/customer` | `pages/customer/index.vue` | 客服页（底栏改为外链） |
| `/zixun` | `pages/zixun/index.vue` | 新闻资讯 iframe |
| `/market` | `pages/market/index.vue` | 市场走势图 + 动态表 |

#### 认证 `pages/auth/`

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/auth/login` | `auth/login/index.vue` | 用户名/密码/验证码登录，可记住账号 |
| `/auth/register` | `auth/register/index.vue` | 注册：用户名、密码、手机、邮箱、验证码 |

#### 首页 `pages/Home/`

| 路径 | 文件 | 功能 |
| --- | --- | --- |
| `/` 实际内容 | `Home/index.vue` | 组装首页，弹出公告 |
| 首页主体 | `Home/debt/index.vue` | 顶栏、快捷入口、轮播、资讯 |
| | `Home/debt/headerTitle.vue` | 标题 + API 线路切换 |
| | `Home/debt/tradeNav.vue` | 快捷：入金 / 出金 / 交易 / 账变 |
| | `Home/debt/tradeNav1.vue` | 扩展快捷：定期、走势、钱包、客服 |
| | `Home/debt/walletNav.vue` | 定期 / 钱包管理 / 下载 / 客服 |
| | `Home/debt/detailBtn.vue` | 详情按钮（当前首页注释） |
| | `Home/swiper/index.vue` | 轮播，调 `/api/carousels` |
| | `Home/news/index.vue` | 资讯列表 `/api/news` |
| | `Home/news/detail/index.vue` | 资讯详情 `/api/new` |
| | `Home/notice/index.vue` | 跑马灯（首页已注释） |

#### 交易 `pages/trade/`

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/trade` | `trade/index.vue` | 仓位列表（普通/贵宾/VIP/钻石），调 `/api/rooms` |
| `/trade/roomDetail` | `trade/roomDetail/index.vue` | 仓内下单：玩法、金额、确认弹窗、提交 `/api/bet` |
| | `trade/roomDetail/Issues.vue` | 当前期号与倒计时，轮询 `/api/issues` |
| | `trade/TotalBalance.vue` / `TotalBalance2.vue` | 余额展示 |
| | `trade/randomTradeCount.vue` | 模拟成交人数 |

#### 定期 `pages/deposit/`

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/deposit` | `deposit/index.vue` | 定期转入。当前界面只开放 15 天、30 天；180/365 天代码已注释保留。调 `/api/investment`、`/api/moveIn` |
| | `deposit/TotalBalance.vue` | 定期页余额组件 |

#### 我的 `pages/my/`

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/my` | `my/index.vue` | 个人中心首页：头像资料 + 钱包快捷 + 常用功能 |
| | `my/info.vue` | 头像上传、余额、设置入口、线路切换 |
| | `my/walletNav.vue` | 入金 / 出金 / 交易 / 账单 |
| | `my/oftenNav.vue` | 登录密码、支付密码、钱包、交易详情、入金记录、账单、定期详情 |
| `/my/setting` | `my/setting/index.vue` | 设置、退出登录 |
| `/my/userCenter` | `userCenter/index.vue` | 账号、真实姓名、资料/密码/钱包入口 |
| `/my/userCenter/baseInfo` | `baseInfo/index.vue` | 修改真实姓名、手机、昵称、邮箱、头像 |
| `/my/userCenter/loginPassword` | `loginPassword/index.vue` | 修改登录密码 |
| `/my/userCenter/tradePassword` | `tradePassword/index.vue` | 设置/修改支付密码 |
| `/my/userCenter/payCard` | `payCard/index.vue` | 钱包 Tab：银联 / 数字钱包 / 香港账户 |
| | `payCard/bankCard.vue` | 已绑定银联列表 |
| | `payCard/numberCard.vue` | 已绑定 USDT 钱包列表 |
| | `payCard/hkCard.vue` | 已绑定香港账户列表 |
| `/my/userCenter/payCard/bank` | `payCard/bank/index.vue` | 添加中国银联 |
| `/my/userCenter/payCard/hkBank` | `payCard/hkBank/index.vue` | 添加香港账户 |
| `/my/userCenter/payCard/number` | `payCard/number/index.vue` | 添加数字钱包（TRC20/ERC20） |

#### 入金 `pages/my/deposit/`

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/my/deposit` | `deposit/index.vue` | 入金方式：银联 / 香港 / 贵金属 / 数字货币（需先完善真实姓名） |
| `/my/deposit/bankCard` | `bankCard/index.vue` | 中国银联充值，`style=1` |
| `/my/deposit/hkBankCard` | `hkBankCard/index.vue` | 香港账户充值 |
| `/my/deposit/metalCard` | `metalCard/index.vue` | 贵金属充值 |
| `/my/deposit/numberCard` | `numberCard/index.vue` | USDT 充值，`style=2`，展示收款地址 |

#### 出金 `pages/my/withdraw/`

| 路由 | 文件 | 功能 |
| --- | --- | --- |
| `/my/withdraw` | `withdraw/index.vue` | 赎回 Tab：银联 / 数字钱包 / 香港；未绑卡会引导去绑定 |
| | `withdraw/balance.vue` | 可出金余额 |
| `/my/withdraw/bankCard` | `bankCard/index.vue` | 银联出金，`style=1` + 支付密码 + `card_id` |
| `/my/withdraw/hkBankCard` | `hkBankCard/index.vue` | 香港账户出金 |
| `/my/withdraw/numberCard` | `numberCard/index.vue` | 数字钱包出金，`style=2` + `wallet_id` |

#### 记录类

| 路由 | 文件 | 功能 | 接口 |
| --- | --- | --- | --- |
| `/my/tradeRecord` | `tradeRecord/index.vue` | 交易注单列表 | `/api/orders` |
| `/my/tradeRecord/detail` | `tradeRecord/detail/index.vue` | 交易详情 | 列表带参 |
| `/my/rechargeRecord` | `rechargeRecord/index.vue` | 入金记录 | `/api/recharges` |
| `/my/rechargeRecord/detail` | `rechargeRecord/detail/index.vue` | 入金详情 |  |
| `/my/withdrawRecord` | `withdrawRecord/index.vue` | 出金记录 | `/api/withdraws` |
| `/my/withdrawRecord/detail` | `withdrawRecord/detail/index.vue` | 出金详情 |  |
| `/my/ledgerRecord` | `ledgerRecord/index.vue` | 账变 / 账单 | `/api/bills` |
| `/my/ledgerRecord/detail` | `ledgerRecord/detail/index.vue` | 账变详情 |  |
| `/my/terminalRecord` | `terminalRecord/index.vue` | 定期存取记录 | `/api/moveRecords` |
| `/my/terminalRecord/detail` | `terminalRecord/detail/index.vue` | 定期详情，可赎回 | `/api/moveOut` |

### 2.4 全局组件

| 组件 | 功能 |
| --- | --- |
| `NavFooter.vue` | 底部五 Tab |
| `NavBar.vue` | 内页顶栏 |
| `ApiLineSwitch.vue` | 切换 API 线路并刷新 |
| `NoticeDialog.vue` | 登录后公告弹窗 |
| `Verify.vue` | 人机验证 |
| `UserAvatar.vue` | 头像 |
| `NotData.vue` | 空列表 |

---

## 三、全部接口信息

### 3.1 约定

- **BaseURL**：`getApiUrl()`，开发默认 `http://127.0.0.1:8000`（见 `.env.development` / `apiLines.ts`）
- **前缀**：除验证码为 GET 外，业务接口均为 **POST** `/api/...`
- **鉴权**：`headers.token` = 登录返回的 `data.token`。`withToken: false` 的接口不带 token
- **Content-Type**：JSON（头像上传为 `multipart/form-data`）
- **后端定义**：`newmark/stock/routes/api.php`（admin 仓库里有一份同结构 API，H5 实际打 stock）

### 3.2 公开接口（无需登录）

| 方法 | 路径 | 前端封装 | 页面 | 请求参数 | 说明 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/captcha` | 直接拼 URL | 登录 / 注册 | 无（防缓存加时间戳） | 图形验证码图片 |
| POST | `/api/register` | `userRegister` | `/auth/register` | `username, password, mobile, email, captcha` | 注册，成功返回 token |
| POST | `/api/login` | `userLogin` | `/auth/login` | `username, password, captcha` | 登录，成功 `data.token` |
| POST | `/api/configs` | `getConfigs` | App 启动 `useGlobalData` | 无 | 全站配置：汇率、限额、客服链接、USDT 地址、定期利率等 |
| POST | `/api/carousels` | `getCarousels` | 首页轮播 | `page, pagesize`（可选） | 轮播图 |
| POST | `/api/notice` | `getNotice` | 跑马灯 | 无 | 跑马灯公告 |
| POST | `/api/news` | `getNews` | 首页资讯 | `page, pagesize`（可选） | 资讯列表 |
| POST | `/api/new` | `getNewsDetail` | 资讯详情 | `info_id` | 资讯详情 |
| POST | `/api/advertisingBoard` | `getAppAdvertizement` | 首页弹窗 | `page, pagesize`（可选） | 广告牌 |
| POST | `/api/rooms` | `getRooms` | `/trade` | `page, pagesize`（可选） | 交易仓位列表：`id, title, min_enter, min_bet, max_bet...` |
| POST | `/api/suggest` | （后台用） | — | `username` | 用户名是否真实号/托号 |
| GET | `/api/backNotice` | （后台轮询） | Admin 顶栏 | `t, nick` | 待审充值提现、在线人数、商户额度 |

### 3.3 用户 / 账户（需 token）

| 方法 | 路径 | 前端封装 | 页面 | 请求参数 | 说明 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/logout` | `userLoginOut` | 设置退出 | 无 | 登出 |
| POST | `/api/userInfo` | `getUserInfo` | 全局 / 个人中心 | 无 | 用户资料、余额、等级、头像 |
| POST | `/api/balance` | `getUserBalance` | 个人中心轮询 | 无 | 仅余额 |
| POST | `/api/updateUserInfo` | `updateUserInfo` | 基本资料 | `real_name, mobile, nickname, email` | 更新资料 |
| POST | `/api/updatePassword` | `updatePassword` | 登录密码 | `password, new_password` | 改登录密码 |
| POST | `/api/addTradePassword` | `addTradePassword` | 支付密码 | `trade_password` | 首次设置支付密码 |
| POST | `/api/updateTradePassword` | `updateTradePassword` | 支付密码 | `trade_password, new_trade_password` | 修改支付密码 |
| POST | `/api/uploadAvatar` | `uploadAvatar` | 个人中心 / 资料 | FormData `avatar` | 上传头像 |
| POST | `/api/online` | （未在 H5 主流程使用） | — | 无 | 心跳在线 |

### 3.4 银行卡 / 钱包

| 方法 | 路径 | 前端封装 | 页面 | 请求参数 | 说明 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/addCard` | `addCard` | 添加银联 / 香港账户 | `card_name, card_number, start_bank, province, city, branch_name, trade_password, type`（1 银联 / 2 香港） | 绑卡 |
| POST | `/api/cards` | `getCard` | 钱包列表、出金页 | 无 | 银行卡列表 |
| POST | `/api/addWallet` | `addWallet` | 添加数字钱包 | `remark, style, wallet, trade_password`（`style` 如 TRC20/ERC20） | 绑 USDT 钱包 |
| POST | `/api/wallets` | `getWallet` | 钱包 / 出金 | 无 | 数字钱包列表 |

### 3.5 充值 / 提现 / 账变

| 方法 | 路径 | 前端封装 | 页面 | 请求参数 | 说明 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/recharge` | `userRecharge` | 各入金页 | `name, money, style`（1 银联类 / 2 数字货币） | 提交充值，后台审核后入账 |
| POST | `/api/recharges` | `getUserRechargeRecord` | 入金记录 | `page, limit` | 充值记录分页 |
| POST | `/api/withdraw` | `userWithdraw` | 出金页 | `style, money, trade_password, card_id` 或 `wallet_id` | 提交提现 |
| POST | `/api/withdraws` | `getUserWithdrawRecord` | 出金记录 | `page, limit` | 提现记录 |
| POST | `/api/bills` | `getUserBillRecord` | 账单记录 | `page, limit` | 账变列表 |
| POST | `/api/orders` | `getUserOrderRecord` | 交易详情 | `page, limit` | 注单列表 |

### 3.6 定期（余额宝）

| 方法 | 路径 | 前端封装 | 页面 | 请求参数 | 说明 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/investment` | `getInvestMents` | `/deposit` | 无 | 定期首页：总获利、昨日获利、各档天数 |
| POST | `/api/moveIn` | `depositIn` | `/deposit` | `money, duration` | 转入。当前前端只提交 15/30 天对应 duration |
| POST | `/api/moveOut` | `getTerminalRecord` | 定期详情赎回 | `id` 等 | 违约赎回 |
| POST | `/api/moveRecords` | `getUserTerminalRecord` | 定期详情列表 | `page, limit` | 存取记录 |

> 前端 `trade.ts` 里还有 `/api/moveRecord`（单数）封装，后端路由实际是 `/api/moveRecords`。列表请用 `user.ts` 的 `getUserTerminalRecord`。

### 3.7 交易下单

| 方法 | 路径 | 前端封装 | 页面 | 请求参数 | 说明 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/play_ways` | `getPlayWays` | 仓详情 | `room_id` | 玩法组：动向（高/空/高多/低空…）+ 极值 |
| POST | `/api/issues` | `getIssues` | 仓详情 / Issues | `room_id, page, pagesize` | 当天已开始奖期列表；`data[].number` 当期，`stop_bet/end_time` 倒计时。依赖后台生成奖期脚本 |
| POST | `/api/bet` | `submitBet` | 仓详情确认下单 | `issue_id, bet`（JSON 字符串，如 `{"高":100,"空":200}`） | 投注扣款。需在截单时间前；余额不足返回 401 |

下单前置：

1. `/api/issues` 必须有**当天进行中的奖期**，否则客户端当期为空、倒计时 0s
2. 奖期由 `php artisan generate:issue` / `run:all` 生成
3. 到期由 `batch:open` 结算盈亏并写账变

### 3.8 站内消息（后端已提供，H5 主流程未接）

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/api/messages` | 消息列表 |
| POST | `/api/message` | 消息详情 |
| POST | `/api/sysMessages` | 系统消息 |
| POST | `/api/sysNotice` | 网站公告分页 |
| POST | `/api/updateUserInfo` | 见上 |

### 3.9 前端 API 文件对照

| 文件 | 覆盖 |
| --- | --- |
| `src/api/common.ts` | `/api/configs` |
| `src/api/home.ts` | 轮播、公告、资讯、广告牌 |
| `src/api/user.ts` | 注册登录、资料密码、卡包、充提、账变、定期记录、头像 |
| `src/api/trade.ts` | 仓位、定期转入、奖期、玩法、下单 |
| `src/api/bet.ts` | `/api/rooms`（与 trade 重复封装） |

### 3.10 关键配置字段（`/api/configs` 的 `data`）

H5 会写入 `localStorage.config_noEncode` 并进 Pinia `common.config`，常用字段：

| key | 用途 |
| --- | --- |
| `kefu_link` / `kefu_link2` | 客服外链 |
| `zixun_link` | 新闻 iframe |
| `img_url` | 图片 CDN 前缀 |
| `depost_min` / `depost_max` | 入金限额 |
| `withdraw_min` / `withdraw_max` | 出金限额 |
| `usdt_rate` | USDT 汇率 |
| `usdt_trc20` / `usdt_erc` | 充值收款地址 |
| `one_day` / `fifteen_day` / `half_year` / `one_year` | 定期天数 |
| `one_day_rate` / `fifteen_day_rate` / … | 定期利率 |
| `one_day_limit` / `fifteen_day_limit` / … | 定期最低存入 |
| `is_yzm` | 是否强制图形验证码 |
| `is_code` | 注册是否强制邀请码 |
| `pubkey` / `pubkey2` | RSA 公钥（H5 当前登录为明文，后台登录页可加密） |
| `ios_download_link` / `android_download_link` | App 下载 |

---

## 四、本地启动备忘

```bash
# H5
cd vueh5 && pnpm start          # http://localhost:3333

# API
cd newmark/stock && php artisan serve --host=127.0.0.1 --port=8000

# Admin
cd newmark/admin && php artisan serve --host=127.0.0.1 --port=8001
# 打开 http://127.0.0.1:8001/hongfu/auth/login

# 开奖定时器（需 PHP Swoole）
cd newmark/stock && php artisan run:all

# 当天奖期（定时器只在 23:30 生成次日时，当天需手动一次）
php artisan generate:issue 0
```

H5 `.env.development` 需指向本地 API 才能形成闭环：

```
VITE_API_URL="http://127.0.0.1:8000"
```
