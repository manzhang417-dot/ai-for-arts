# AI FOR ARTS · 部署上线指南（Pages Functions 方案）

> 本指南已更新：不再需要单独的 Worker。代理函数与网页
> 一起打包上传到 Cloudflare Pages，同一个域名搞定一切。
> 旧的 worker.js 和 ai-for-arts-proxy Worker 可以不用了。

架构：

```
读者浏览器 ──> https://你的项目.pages.dev          （网页）
                └─> https://你的项目.pages.dev/api/chat （代理函数，Key 藏在这里）
                        └─> DeepSeek API
```

---

## 你要上传的东西

桌面 `ai-for-arts/site` 文件夹，结构如下（已备好，勿改动）：

```
site/
├── index.html            ← 网页
└── functions/
    └── api/
        └── chat.js       ← 代理函数（自动挂载为 /api/chat）
```

---

## 第一步：部署到 Cloudflare Pages（5 分钟）

1. Cloudflare 控制台 → 左侧 **Compute** → **Workers & Pages**
2. 点 **Create（创建）** → 选 **Pages** 标签页
3. 选 **Upload assets / Direct Upload（直接上传）**
4. 项目名填 `ai-for-arts`（这决定网址：`https://ai-for-arts.pages.dev`）
5. **把整个 `site` 文件夹拖进上传框**
   （注意：拖文件夹本身，不是只拖 index.html——
   functions 目录必须一起上传，代理才会生效）
6. 点 **Deploy site（部署）**

## 第二步：配置 API Key（3 分钟）

1. 进入刚创建的 Pages 项目 → **Settings（设置）** →
   **Variables and Secrets（变量和机密）**
2. 点 **Add（添加）**：
   - 类型：**Secret（机密）**
   - 变量名：`DEEPSEEK_API_KEY`
   - 值：你的 DeepSeek Key（sk- 开头）
3. 保存。
4. **重要**：环境变量对「配置之后的部署」才生效——
   回到项目 **Deployments** 页，点 **Create new deployment**，
   把 `site` 文件夹重新拖一次、再部署一次即可。

## 第三步：验证（1 分钟）

打开 `https://你的项目.pages.dev` → Prompt 写作 →
随便填一个研究需求 → 点「生成提示词」。
右侧信笺开始逐字吐出文字，即全部成功。🎉

---

## 日常更新网页

改动 `site/index.html` 后，到 Pages 项目 → **Deployments** →
**Create new deployment**，重新拖入整个 `site` 文件夹即可，
十秒生效，网址不变。

---

## 花费与额度

| 项目 | 免费额度 | 说明 |
|------|---------|------|
| Cloudflare Pages（含 Functions） | 每天 100,000 次函数请求 | 托管网页 + 代理 |
| DeepSeek API | 按量付费 | 唯一真实开销，一次生成约几厘钱 |

建议到 DeepSeek 开放平台（platform.deepseek.com）给 Key
设一个月度消费上限，双保险。

---

## 常见问题

**Q：本地双击 index.html，生成提示词报「墨迹未至」？**
正常。代理是相对路径 `/api/chat`，只在部署到 Pages 后才存在。
本地只能预览界面与两个不耗 token 的实验区，AI 生成需上线后测。

**Q：上线后仍报「墨迹未至」？**
① 检查上传时是否把整个 site 文件夹（含 functions 目录）拖了进去——
   可在项目部署详情里看到文件列表是否包含 functions/api/chat.js；
② 检查 DEEPSEEK_API_KEY 是否已配置，且配置后重新部署过一次；
③ 打开浏览器开发者工具（F12）→ Network，看 /api/chat 返回什么状态码。

**Q：国内读者能打开吗？**
`*.pages.dev` 在国内大部分地区可直接访问。若日后想更稳，
可购买一个域名绑定到 Pages（控制台内一键操作，无需备案，
但使用国内 CDN 加速则需备案）。

**Q：换 API Key？**
到 Pages 项目的 Variables and Secrets 里更新，然后重新部署一次。
