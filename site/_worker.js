/**
 * AI FOR ARTS · 同域代理（Pages _worker.js 高级模式）
 * 拖拽上传即可生效：本文件与 index.html 一起放在 site 根目录。
 * - /api/chat 的 POST 请求 → 转发给 DeepSeek（Key 存于环境变量）
 * - 其余请求 → 原样返回静态网页
 */

const DEEPSEEK_URL = 'https://api.deepseek.com/v1/chat/completions';
const MODEL_WHITELIST = ['deepseek-chat'];   // 只放行网站用到的模型
const MAX_BODY_BYTES = 64 * 1024;            // 请求体上限 64KB，防滥用

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 非 API 路径：交还给静态资源（index.html 等）
    if (url.pathname !== '/api/chat') {
      return env.ASSETS.fetch(request);
    }

    const json = (obj, status) => new Response(JSON.stringify(obj),
      { status, headers: { 'Content-Type': 'application/json' } });

    if (request.method !== 'POST') return json({ error: 'method not allowed' }, 405);

    // 读取并校验请求体
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ error: 'request too large' }, 413);
    let body;
    try { body = JSON.parse(raw); } catch { return json({ error: 'invalid JSON' }, 400); }
    if (!MODEL_WHITELIST.includes(body.model)) return json({ error: 'model not allowed' }, 400);
    if (!env.DEEPSEEK_API_KEY) return json({ error: 'DEEPSEEK_API_KEY not configured' }, 500);

    // 转发给 DeepSeek，流式响应原样透传
    const upstream = await fetch(DEEPSEEK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        'Content-Type': upstream.headers.get('Content-Type') || 'text/event-stream',
      },
    });
  },
};
