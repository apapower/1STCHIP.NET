# AGENTS.md - 1STCHIP.NET（豐權佑電子）

## 项目概览
- 项目名称：1STCHIP.NET
- 类型：企业官网落地页（单页滚动式）
- 公司：豐權佑電子有限公司（1STCHIP CO.,LTD）
- 行业：台湾电子元器件分销
- 语言：繁体中文为主，部分英文对照

## 技术栈
- 纯 HTML5 + CSS3 + Vanilla JavaScript
- 无框架、无构建步骤
- Google Fonts: Noto Sans TC + Inter（使用 fonts.googleapis.cn 域名）
- Node.js serve 作为开发/生产静态服务器（通过 pnpm 管理依赖）

## 目录结构
```
.
├── index.html          # 主页面（所有 section）
├── styles/
│   └── main.css        # 全部样式（CSS 变量管理配色）
├── scripts/
│   └── main.js         # 交互逻辑（导航、动画、表单）
├── package.json        # Node.js 依赖配置（serve 静态服务器）
├── DESIGN.md           # 设计规范文件
├── .coze               # 项目配置
└── AGENTS.md           # 项目说明（本文件）
```

## 页面结构（index.html）
1. **导航栏** (`#navbar`) - 固定顶部，滚动变色，移动端汉堡菜单
2. **Hero 首屏** (`#home`) - 渐变背景 + 电路纹理 + CTA 按钮 + 数据卡片
3. **关于我们** (`#about`) - 公司简介 + 4 个亮点卡片
4. **服务项目** (`#services`) - 4 个服务卡片（SVG 图标）
5. **为什么选择我们** (`#why-us`) - 6 个优势网格
6. **联系我们** (`#contact`) - 联系信息 + 询价表单（纯前端）
7. **Footer** - 公司信息 + 快速链接

## 关键样式变量（styles/main.css）
- `--color-primary: #1a56db` 主色
- `--color-secondary: #2563eb` 交互色
- `--color-accent-light: #dbeafe` 浅蓝点缀
- `--transition-base: cubic-bezier(0.16, 1, 0.3, 1)` 缓动曲线

## 开发命令
- 安装依赖：`pnpm install`
- 启动服务：`pnpm start`（等同于 `serve -l ${DEPLOY_RUN_PORT} -s .`）
- 无构建步骤，修改文件后刷新浏览器即可

## 注意事项
- 所有图标使用内联 SVG，不依赖外部图标库
- 表单为纯前端展示，提交后显示成功提示（无后端）
- 使用 IntersectionObserver 实现滚动淡入动画
- 响应式断点：1024px / 768px / 480px
