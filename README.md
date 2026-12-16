# 旅笔 TripNotes

Vite + React 单页旅行路线规划演示。Node 22.12+ 下执行 `npm ci`、`npm run dev` 开发，执行 `npm run build` 生成 `dist/`。

## 已发布

- GitHub 仓库：<https://github.com/HAMMER44961/tripnotes>
- GitHub Pages：<https://hammer44961.github.io/tripnotes/>
- `main` 分支保存源码；`gh-pages` 分支保存发布构建。修改源码后需重新构建并更新 `gh-pages` 分支。

## Supabase 云端行程

1. 在 Supabase 创建项目，在 SQL Editor 执行 `schema.sql`。
2. 在项目 Auth 设置中开启 Email 登录，并将部署后的站点 URL 加入 Redirect URLs。
3. 在 GitHub 仓库 Actions secrets 中设置 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_PUBLISHABLE_KEY`，用这两个变量重新构建前端并部署。
4. 公开部署只使用 Publishable/anon key，绝不能把 `service_role` 或 Secret key 放进前端。

Supabase 项目需由站点所有者创建并持有。当前站点未配置 Supabase 项目 URL 与 Publishable key，因此保存行程暂时只写入本机浏览器；接入后，登录用户保存的路线会写入 Supabase，RLS 按用户隔离。

## 官方票务入口

行程编辑页中提供景点官方预约或购票指引。跳转目标由景点运营方控制；旅笔不经手付款、订单、库存，也不承诺余票或实时价格。部分官方渠道要求微信/支付宝小程序或实名预约。

- 成都大熊猫繁育研究基地：<https://www.panda.org.cn/yd/service/ticket/>
- 成都武侯祠：<https://whpww.cdwuhouci.cn/login>
- 重庆长江索道：<https://www.cqsuodao.com/zaixiandingpiao.html>
- 湖南博物院：<https://yuyues.hnmuseum.com/w/home>
- 岳麓书院：<https://ylsy.hnu.edu.cn/wbly/cgdn/zxdp.htm>

图片授权与实时票价、开放信息请在正式运营前核实。门票估算仅用于课程演示。
