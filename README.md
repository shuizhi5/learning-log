# AI Agent 学习笔记

一份持续积累的 AI Agent 学习笔记（VitePress 静态站）。

- 在线浏览：https://shuizhi5.github.io/learning-log/
- 共 50 篇主题笔记：Python 基础 / FastAPI 后端 / Coze / 提示词工程 / RAG / 向量库 / LangGraph / Agent 框架 / MCP / Agent Skills / LoRA 微调 / OpenClaw / Vibe Coding

## 本地开发

```bash
npm install
npm run docs:dev      # http://localhost:5173/learning-log/
npm run docs:build
```

## 目录

```
docs/
  index.md          首页
  notes/NN.md       50 篇笔记（标题见 frontmatter）
  .vitepress/config.mts   站点配置（侧边栏按四大模块分组）
.github/workflows/deploy.yml   push 后自动构建并部署 GitHub Pages
```

笔记内容整理自个人学习记录（已去除时间线与项目专有信息）。
