# RE4 Guide | 生化危机4重制版攻略指南

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.4.21-4FC08D?style=flat-square&logo=vue.js" alt="Vue 3">
  <img src="https://img.shields.io/badge/Vite-4.5.14-646CFF?style=flat-square&logo=vite" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=flat-square&logo=tailwindcss" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="License">
</p>

<p align="center">
  <b>终极生化危机4重制版攻略宝典</b>
</p>

<p align="center">
  🎮 <a href="#功能特性">功能特性</a> •
  🚀 <a href="#快速开始">快速开始</a> •
  📖 <a href="#项目结构">项目结构</a> •
  🤝 <a href="#贡献指南">贡献指南</a>
</p>

---

## ✨ 功能特性

| 模块 | 描述 | 数量 |
|------|------|------|
| 📖 **章节攻略** | 16章完整流程攻略 | 16 |
| 💀 **Boss战** | Boss弱点与战斗策略 | 多个 |
| 🧩 **谜题解析** | 全谜题详细解法 | 15 |
| 📜 **商人请求** | 支线任务与奖励 | 多个 |
| ⚔️ **武器库** | 29种武器详细数据 | 29 |
| 💎 **宝藏收集** | 93种宝藏精确位置 | 93 |
| 🎎 **人偶收集** | 16个Castellan位置 | 16 |
| 🗺️ **流程图** | 互动式故事线流程图 | - |

### 🎨 设计特点

- 🌙 **沉浸式暗黑主题** - 专为生化危机氛围设计的暗色调UI
- ✨ **精美动画效果** - 流畅的页面过渡和交互动效
- 🔍 **智能搜索** - 基于 Fuse.js 的全站搜索功能
- 📱 **响应式设计** - 完美适配桌面端和移动端
- 🎯 **精准定位** - 每个宝藏、武器的精确位置标注

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/re4-guide.git
cd re4-guide

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 构建

```bash
# 生产环境构建
npm run build

# 预览生产构建
npm run preview
```

---

## 📖 项目结构

```
re4-guide/
├── 📁 .github/
│   └── workflows/          # GitHub Actions 工作流
├── 📁 dist/                # 构建输出目录
├── 📁 src/
│   ├── 📁 components/      # 公共组件
│   │   ├── NavBar.vue      # 导航栏
│   │   ├── SearchBar.vue   # 搜索栏
│   │   └── VirtualList.vue # 虚拟列表
│   ├── 📁 data/            # 数据文件
│   │   ├── chapters.js     # 章节数据
│   │   ├── bosses.js       # Boss数据
│   │   ├── weapons.js      # 武器数据
│   │   ├── treasures.js    # 宝藏数据
│   │   ├── puzzles.js      # 谜题数据
│   │   ├── requests.js     # 请求任务数据
│   │   ├── castellans.js   # 人偶数据
│   │   └── storyFlow.js    # 故事线数据
│   ├── 📁 router/          # 路由配置
│   │   └── index.js
│   ├── 📁 views/           # 页面视图
│   │   ├── Home.vue        # 首页
│   │   ├── Chapters.vue    # 章节列表
│   │   ├── ChapterDetail.vue # 章节详情
│   │   ├── Bosses.vue      # Boss战
│   │   ├── Weapons.vue     # 武器库
│   │   ├── Treasures.vue   # 宝藏收集
│   │   ├── Puzzles.vue     # 谜题解析
│   │   ├── Requests.vue    # 商人请求
│   │   ├── Dolls.vue       # 人偶收集
│   │   └── FlowChart.vue   # 流程图
│   ├── App.vue
│   ├── main.js
│   ├── style.css
│   └── input.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🛠️ 技术栈

### 核心框架
- [Vue 3](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Vue Router 4](https://router.vuejs.org/) - 官方路由管理
- [Vite](https://vitejs.dev/) - 下一代前端构建工具

### UI & 样式
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- [Lucide Vue](https://lucide.dev/) - 精美图标库

### 功能增强
- [@vue-flow/core](https://vueflow.dev/) - 互动式流程图组件
- [@vueuse/core](https://vueuse.org/) - Vue 组合式工具集
- [Fuse.js](https://fusejs.io/) - 轻量级模糊搜索库

---

## 🎮 内容概览

### 游戏章节

游戏分为三大区域，共16章：

| 区域 | 章节 | 描述 |
|------|------|------|
| 🏘️ **村庄** | 1-6 | 游戏开始区域，充满敌意的村庄 |
| 🏰 **城堡** | 7-12 | 萨拉查家族的古老城堡 |
| 🏝️ **岛屿** | 13-16 | 洛斯伊卢米纳多斯的研究基地 |

### 数据覆盖

- ✅ **16章**完整攻略
- ✅ **29种**武器详细数据
- ✅ **93种**宝藏收集位置
- ✅ **16个**城主玩偶位置
- ✅ **15个**谜题解法
- ✅ 全部商人请求任务
- ✅ Boss战策略指南

---

## 🌐 部署

### Vercel (推荐)

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### GitHub Pages

项目已配置 GitHub Actions 工作流，推送至 `main` 分支将自动部署。

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 提交 Issue

如果您发现了问题或有新功能建议，请提交 Issue：

1. 使用清晰的标题描述问题
2. 提供详细的复现步骤
3. 附上相关截图（如适用）

### 提交 Pull Request

1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

---

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。

---

## 🙏 致谢

- [Capcom](https://www.capcom.com/) - 生化危机4重制版的开发商
- [Vue.js 团队](https://vuejs.org/) - 优秀的前端框架
- [Tailwind CSS 团队](https://tailwindcss.com/) - 强大的 CSS 工具
- 所有贡献者和玩家社区

---

<p align="center">
  Made with ❤️ for RE4 Fans
</p>

<p align="center">
  <sub>Disclaimer: This is a fan-made guide. Resident Evil is a trademark of Capcom Co., Ltd.</sub>
</p>
