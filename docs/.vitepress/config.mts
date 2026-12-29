import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'

const indexFile = path.resolve(__dirname, '../notes_index.json')
const notes: { no: number; title: string }[] = JSON.parse(fs.readFileSync(indexFile, 'utf-8'))

const GROUPS = [
  { text: '① 基础与后端', from: 1, to: 15 },
  { text: '② Coze · 提示词 · RAG', from: 16, to: 31 },
  { text: '③ Agent · MCP · Skills', from: 32, to: 42 },
  { text: '④ 微调 · OpenClaw · Vibe Coding', from: 43, to: 50 },
]

const sidebar = GROUPS.map((g) => ({
  text: g.text,
  collapsed: false,
  items: notes
    .filter((n) => n.no >= g.from && n.no <= g.to)
    .map((n) => ({
      text: `${String(n.no).padStart(2, '0')} · ${n.title}`,
      link: `/notes/${String(n.no).padStart(2, '0')}`,
    })),
}))

export default defineConfig({
  base: '/learning-log/',
  lang: 'zh-CN',
  title: 'AI Agent 学习笔记',
  description: 'Python 后端 · RAG · LangGraph · MCP · 微调 —— 一份持续积累的 AI Agent 学习笔记',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记目录', link: '/notes/01' },
      { text: 'GitHub', link: 'https://github.com/shuizhi5' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    footer: {
      message: '记一点，算一点。',
      copyright: 'Copyright © 2026 shuizhi5',
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/shuizhi5' }],
  },
  ignoreDeadLinks: true,
  markdown: {
    config(md) {
      // 笔记里有大量 {{ }}（模板/JSON 示例），用 v-pre 跳过 Vue 模板编译
      const origRender = md.render.bind(md)
      md.render = (src, env) => `<div v-pre>
${origRender(src, env)}
</div>`
    }
  },
})
