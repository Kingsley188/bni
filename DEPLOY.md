# bnicheer.com 部署说明

这个目录已经整理成一个可直接部署到 Cloudflare Workers 的静态站项目。

## 目录结构

- `public/index.html`：首页
- `public/bni-logo.png`：BNI 商标
- `public/image.png`：二维码
- `src/worker.js`：根域名跳转到 `www` 的最小 Worker
- `wrangler.jsonc`：Cloudflare Workers 配置

## 本地预览

```bash
npm run dev
```

默认会启动 Wrangler 本地开发服务。

## 正式部署前

1. 在 Cloudflare 创建 `bnicheer.com` zone。
2. 把 DNSPod 的 NS 切换为 Cloudflare 提供的 NS。
3. 等 zone 变成 active。
4. 确认 `bnicheer.com` 和 `www.bnicheer.com` 都没有冲突的 DNS 记录。

## 部署

```bash
npm run deploy
```

首次部署前如果未登录，需要先执行：

```bash
npx wrangler login
```

或者配置 Cloudflare API Token。

## 预期行为

- `https://www.bnicheer.com` 返回站点首页。
- `https://bnicheer.com` 永久跳转到 `https://www.bnicheer.com`。

## 中国大陆上线说明

如果后续要正式接入 Cloudflare China Network，需要先完成 ICP 备案。ICP备案完成后，再把备案号补到页面 footer。
