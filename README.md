# Vergil Lu — Personal Archive

基于 Astro 的个人学术主页与开发作品集。

## 本地运行

使用 Node.js 24 LTS。

```sh
npm ci
npm run dev
```

使用 `npm run check` 检查类型，使用 `npm run build` 生成 `dist/`。

## 内容维护

- `src/data/archive.ts` 管理导航、教育、荣誉与联系信息。公开邮箱、学术主页和简历链接在此配置。
- `src/content/research/` 保存研究条目和投稿状态。首页链接到日期最新的条目。
- `src/content/projects/` 保存项目说明，按 `order` 排序。首页推荐排序最靠前且设有 `reel` 的项目。
- 项目的 `page` 可指向独立作品页。Flora’s Garden 使用 `src/pages/projects/floras-garden.astro`，专用样式和交互分别在 `src/styles/garden.css` 和 `src/scripts/garden.ts`。
- 项目可用 `demo` 链接试玩版。视频配置参考 `floras-garden.md`，封面放在 `src/assets/`，视频和 WebVTT 字幕放在 `public/`，章节起点按秒填写。
- `src/content/logs/` 保存开发日志。每篇 Markdown 自动生成独立链接。
- `src/assets/portrait-placeholder.webp` 是主页和档案的剪影，可替换为公开个人头像。

## 部署

将仓库的 **Settings → Pages → Source** 设为 **GitHub Actions**。推送到 `main` 后，`pages.yml` 检查并构建站点，然后部署到 [GitHub Pages](https://vergilu.github.io/)。


<details>
<summary>剪影生成提示词</summary>

使用内置 ImageGen 生成。

> Use case: stylized-concept. Website hero asset for an original constructivist archive about a software researcher. Create a single anonymous human placeholder, chest-up, front-facing with a slight three-quarter turn, centered in a tall composition. Black charcoal industrial field jacket with sculptural high collar, soft fabric folds and restrained stitching. Head appears as a near-black shadow silhouette with subtle lighting on hair and jaw, no identifiable eyes or face. Grayscale editorial photography mixed with fine analogue halftone grain, hard top-left directional light, graphite midtones, strong readable outline. Full top of head visible with ample clearance, shoulders entirely visible and torso may leave the bottom edge. Fully transparent background, clean alpha around person, leave outside empty for the site's CSS geometry. No text, no graphics, no symbols, no logos, no colors, no weapons, no armor, no famous character. Original neutral stand-in for a future headshot.

</details>
