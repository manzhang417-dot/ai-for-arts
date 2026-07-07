# AI FOR ARTS · 数字人文工具箱

> 当人文遇见算法 —— 一个面向人文学科学者的 AI 赋能工具站

🔗 在线体验：https://ai-for-arts.pages.dev

![License](https://img.shields.io/badge/license-MIT-green)
![Tech](https://img.shields.io/badge/tech-HTML5%20%2B%20Tailwind%20%2B%20Vanilla%20JS-blue)
![Deploy](https://img.shields.io/badge/deploy-Cloudflare%20Pages-orange)

## 这是什么

许多人文学科的学者（历史、文学、哲学……）面对 AI 时有两个共同的困境：
**不知道怎么向大模型提出专业的问题**，以及**不敢碰代码**。

AI FOR ARTS 试图用一个轻盈的网页同时回应这两件事：

### 🖋 Prompt 锻造炉

选择你的专业门类（哲学 / 经济学 / 法学 / 教育学 / 文学 / 历史学 /
管理学 / 艺术学），填写研究方向，用大白话描述你想让 AI 做什么——
后台的提示词专家模型会把它熔炼成一枚**符合你所在学科研究范式**的
结构化学术 Prompt（流式打字机输出，一键复制，可直接投喂
GPT / Claude / DeepSeek / Kimi / 豆包 / Gemini / GLM）。

生成的 Prompt 会自动贴合学科纪律：历史学之于史料互证、
法学之于规范分析、经济学之于因果识别……而非通用套话。

### 🧪 数字人文实验室

三个零门槛、纯前端、不耗任何 API 额度的交互实验，
每个都配有「代码人话翻译机」——用温柔通俗的人文叙事逐行解释代码：

| 实验 | 亲手一试 | 技术实现 |
|------|---------|---------|
| 历史地理信息系统 (Historical GIS) | 输入「地名，年份，经纬度，事由」，生成可缩放的行迹地图 | Leaflet |
| 文献知识图谱与语义网 | 输入「主语，关系，宾语」三元组，织成知识之网 | 自研力导向布局 + 原生 SVG |
| 数字古籍文本校勘 | 贴入底本与校本，逐字比对、自动出校 | LCS 动态规划 |

## 技术架构

```
浏览器 ──> Cloudflare Pages（静态页 index.html）
              └─> /api/chat（_worker.js 同域代理）
                     └─> DeepSeek API（Key 存于环境变量，不进前端）
```

- **前端**：单文件 `index.html`，HTML5 + Tailwind CSS (CDN) + 原生 JavaScript，无构建步骤
- **代理**：`_worker.js`（Cloudflare Pages 高级模式），流式 SSE 透传、
  模型白名单、请求体限额，API Key 服务端隔离
- **视觉**：现代极简新中式——宣纸白底、衬线大字距、朱砂红点缀、信笺底纹

## 自己部署一份

1. Fork 或下载本仓库
2. 注册 [Cloudflare](https://dash.cloudflare.com/)，进入 Workers & Pages →
   Create → Pages → **Upload assets**，把 `site` 文件夹整个拖进去
3. 在 Pages 项目的 Settings → Variables and Secrets 添加 Secret：
   `DEEPSEEK_API_KEY` = 你的 [DeepSeek API Key](https://platform.deepseek.com/)
4. 重新部署一次（环境变量对之后的部署才生效），完成 🎉

详细步骤见 [DEPLOY.md](./DEPLOY.md)。

想换别家模型？改 `_worker.js` 里的 `DEEPSEEK_URL` 与
`MODEL_WHITELIST`，以及 `index.html` 里 `AI_CONFIG.MODEL_NAME` 即可
（任何 OpenAI 兼容接口都通用）。

## 项目结构

```
.
├── site/
│   ├── index.html      # 网页本体（含全部样式与交互逻辑）
│   └── _worker.js      # 同域 API 代理（Cloudflare Pages 高级模式）
├── DEPLOY.md           # 保姆级部署教程
├── LICENSE
└── README.md
```

## 致谢与说明

- 本项目从产品设计、代码编写到部署排障，全程采用
  AI 辅助编程（Vibe Coding）完成
- 大模型服务由 [DeepSeek](https://www.deepseek.com/) 提供
- 地图组件 [Leaflet](https://leafletjs.com/)，
  底图 [CartoDB](https://carto.com/)，图标 [Lucide](https://lucide.dev/)

## License

[MIT](./LICENSE) — 欢迎自由使用、修改与二次分发。
