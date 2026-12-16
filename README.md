# 旅笔 TripNotes

Vite + React 单页旅行路线规划演示。Node 22.12+ 下执行 `npm ci`、`npm run dev` 开发，执行 `npm run build` 生成 `dist/`，可部署到 Cloudflare Pages。

## Supabase 云端行程

1. 在 Supabase 创建项目，在 SQL Editor 执行 `schema.sql`。
2. 在项目 Auth 设置中开启 Email 登录，并将部署后的站点 URL 加入 Redirect URLs。
3. 在 GitHub 仓库 Settings → Secrets and variables → Actions 中新增仓库 secrets：`VITE_SUPABASE_URL` 和 `VITE_SUPABASE_PUBLISHABLE_KEY`。公开部署只使用 Publishable/anon key，绝不能把 `service_role` 或 Secret key 放进前端。
4. 重新部署。账户窗口输入邮箱并点链接登录；之后保存的路线会写入 Supabase，游客数据保存在本机浏览器。

Supabase 项目需由站点所有者创建并持有。当前工作区没有项目 URL 或 Publishable key，因此云端保存尚未启用。`schema.sql` 使用 RLS 限制每个登录用户只能读取、写入和删除自己的行程。

## 票务入口

行程编辑页中已为有官方渠道的景点提供跳转链接。跳转目标由景点运营方控制；旅笔不经手付款、订单、库存，也不承诺余票或实时价格。部分官方渠道需要微信/支付宝小程序或实名预约，用户需在官方页面完成预约/支付。

- 成都大熊猫繁育研究基地：<https://www.panda.org.cn/yd/service/ticket/>
- 成都武侯祠：<https://whpww.cdwuhouci.cn/login>
- 重庆长江索道：<https://www.cqsuodao.com/zaixiandingpiao.html>
- 湖南博物院：<https://yuyues.hnmuseum.com/w/home>
- 岳麓书院：<https://ylsy.hnu.edu.cn/wbly/cgdn/zxdp.htm>

## GitHub Pages 部署

仓库已附 GitHub Actions 工作流 `.github/workflows/pages.yml`。将源码推送到 GitHub 仓库的 `main` 分支，在仓库 Settings → Pages 选择 GitHub Actions 作为发布源，之后每次推送会自动构建并发布 `dist`。如需云端行程，先按上文添加 Supabase secrets；没有 secrets 时网站仍可作为本机游客演示。

当前工作区尚未连接 GitHub 远程仓库；检查发现本机 `gh` 登录令牌已失效。重新登录 GitHub CLI 后，创建/选择 GitHub 仓库并推送 `main` 分支即可触发发布。

图片授权与实时票价/开放信息请在正式对外运营前进一步核实。门票估算仅用于课程演示。
