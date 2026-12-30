# 可海辰 · 研究笔记 / Haichen Ke · Research Notebook

一份公开的、会持续生长的研究笔记：问题、方法、阅读，以及尚未完成的思考。  
A public notebook of questions, methods, and unfinished thoughts.

- 线上站点（Netlify）：**https://kehaichen.netlify.app/**
- 中文站点：**https://kehaichen.netlify.app/**
- English site：**https://kehaichen.netlify.app/en/**
- 源码仓库：**https://github.com/KeHaichen/personal-website**
- GitHub Pages 镜像（备用，待 GitHub 解除新账号 Actions 限制后生效）：**https://kehaichen.github.io/personal-website/**
- 技术栈：Astro 7 + Markdown 内容集合，静态输出，无后端、无数据库、无统计追踪。
- 设计：参考 [menghaowei.github.io/mhw](https://menghaowei.github.io/mhw/) 的极简科学主页风格——白底、墨黑、青绿、窄版心、衬线标题与无衬线正文；首页用自行渲染的 3D 核小体主视觉，支持自动深浅色；个人照片只出现在 CV 页面与 PDF 中。

## 快速开始

环境要求：Node.js 22.23+（当前项目在 Node 24 上构建），pnpm 7+（当前使用 pnpm 11）。

```bash
pnpm install
pnpm dev        # 本地开发，默认 http://localhost:4321/
pnpm build      # 构建到 dist/（默认根路径，用于 Netlify）
pnpm preview    # 预览构建结果，默认 http://localhost:4321/
pnpm cv:pdf     # 重新生成中英文 CV PDF（先执行 pnpm build）
pnpm qa         # 行为检查（需先启动本地服务，如 pnpm preview）
pnpm previews   # 生成桌面/移动端/浅色/深色截图到 .preview/（需本地服务）
```

> 默认构建为根路径，面向 Netlify。GitHub Pages 工作流会通过环境变量 `SITE_BASE=/personal-website` 生成项目子路径版本。

> 本机若没有全局 Node / pnpm，可使用 DSH 自带的运行环境；也可以按 Node.js 与 pnpm 官方说明安装。  
> 当前机器上 Git 安装在 `C:\Users\KE\AppData\Local\Programs\PortableGit\cmd`，已加入用户 PATH；新开的终端可直接使用 `git`。

## 站点地图

| 页面 | 中文路径 | English path |
|---|---|---|
| 首页 | `/` | `/en/` |
| 研究 | `/research/` | `/en/research/` |
| 铁蛋白-siRNA 项目 | `/research/ferritin-sirna-delivery/` | `/en/research/ferritin-sirna-delivery/` |
| CBASS PNP-SAVED 项目 | `/research/cbass-pnp-saved/` | `/en/research/cbass-pnp-saved/` |
| 研究笔记 | `/notebook/` | `/en/notebook/` |
| 开篇笔记 | `/notebook/why-heterochromatin/` | `/en/notebook/why-heterochromatin/` |
| 简历 | `/cv/` | `/en/cv/` |

导航只保留：首页 / 研究 / 研究笔记 / 简历。联系邮箱在页脚和 CV 页；不单独做 About、Contact。
首页结构为：Hero（3D 核小体主视觉 + 身份 + 研究陈述 + 入口）→ 研究问题 → 近期笔记 → 早期工作 → 极简页脚。原“现在”三栏与完整个人简介不再单独占用首页，身份与去向信息放在 Hero，完整简介与经历在 CV。

> 上表为站内路径。Netlify 线上地址直接拼接，例如研究页为 `https://kehaichen.netlify.app/research/`；GitHub Pages 镜像则需要加 `/personal-website` 前缀。

## 如何添加一篇研究笔记

1. 复制模板：`templates/note.zh.md` → `src/content/notes/<slug>.zh.md`
2. 如需要英文版，复制 `templates/note.en.md` → `src/content/notes/<slug>.en.md`
3. 修改 frontmatter 与正文，然后提交：

```bash
git add src/content/notes
git commit -m "notes: add <slug>"
```

文件名里的 `<slug>` 就是 URL：`/notebook/<slug>/`。文件名必须以 `.zh.md` 或 `.en.md` 结尾。

### 笔记 frontmatter

```yaml
---
title: "标题"
summary: "一句话摘要，会出现在列表卡片上。"
date: "2026-12-16"
tags:
  - "research"   # 可选：research / learning / reading
---
```

- `date` 必须是带引号的 `YYYY-MM-DD`。
- `tags` 使用 `research`、`learning`、`reading` 之一或多个；对应页面上的「科研 / 学习 / 阅读」筛选项。
- 中文笔记是必需的；英文笔记可选。如果暂时没有英文版，英文站会显示中文原文并标注 “English version pending”。
- 英文站列表会包含只有中文版的笔记；中文站只列出有 `.zh.md` 的笔记。
- 首页只展示最新 3 篇；研究笔记页展示全部并支持按标签筛选。

## 如何添加一个研究项目

1. 复制 `templates/project.zh.md` → `src/content/projects/<slug>.zh.md`
2. 复制 `templates/project.en.md` → `src/content/projects/<slug>.en.md`（项目页目前要求中英两份）
3. 把图版放进 `public/images/figures/`，在 frontmatter 中填写 `figure`、`figureAlt`、`figureCaption`
4. 在 `order` 中设置排序（数字小的在前），然后提交。

项目 frontmatter 的必填字段见模板。`methods` 显示在项目页左侧栏；首页与研究页的项目列表采用文字列表，不放大图。

## 如何修改 CV

- 网页 CV 与 PDF 的数据源：`src/data/cv.ts`
- 荣誉、课程、技能、未来信息等都在这里；中英文各一份。
- 肖像：`public/images/portrait.webp`，在 CV 页头部显示，并自动带入两份 PDF；其他页面不使用。
- 修改后重新生成 PDF：

```bash
pnpm build
pnpm cv:pdf
```

`pnpm cv:pdf` 使用本机 Chrome（默认 `C:\Program Files\Google\Chrome\Application\chrome.exe`）无头打印；如果 Chrome 在其他位置，设置 `CHROME_PATH` 环境变量。打印样式位于 `src/styles/global.css` 的 `@media print` 部分，并会强制使用浅色纸面。

生成的 PDF 在：

- `public/cv/Haichen-Ke-CV-zh.pdf`
- `public/cv/Haichen-Ke-CV-en.pdf`

当前两份 PDF 均为 1 页，包含肖像；CV 页的下载按钮会自动使用这两个文件。

## 如何修改首页 / 页面文案

- 首页：`src/components/pages/HomePage.astro`
- 研究文案（首页研究区与研究页共用）：`src/data/research.ts`
- 研究页：`src/components/pages/ResearchPage.astro`
- 研究笔记：`src/components/pages/NotebookPage.astro`
- 简历页（CV）：`src/components/pages/CvPage.astro`
- 导航、邮箱、主视觉路径、颜色常量：`src/data/site.ts`
- 线上域名 / 仓库 / 子路径：`site.config.mjs`
- 全局视觉、响应式、深色模式与打印样式：`src/styles/global.css`

## 图片与图版

- **首页主视觉**：`public/images/hero-nucleosome-light.webp`、`hero-nucleosome-dark.webp`
  - 原创 3D 渲染：基于 RCSB PDB 结构 **1KX5**（核小体核心颗粒）中的组蛋白八聚体与 DNA 双链，用 **3Dmol.js** 自行渲染；象牙白为组蛋白表面，青绿/陶土为 DNA 双链。
  - 未使用参考站的图片；浅色、深色各一张，由页面根据 `prefers-color-scheme` 切换。
  - 页脚上方与 Hero 底部有科学说明与署名（PDB 1KX5 · 3Dmol.js）。
- **个人肖像**：`public/images/portrait.webp`
  - 来源：`个人照片.jpg`（保留在本地，不提交到公开仓库）
  - 重新生成：`python scripts/process_portrait.py`（需要 Pillow + numpy）
  - 使用范围：仅 CV 页面与中英文 CV PDF。
- **项目图版**：`public/images/figures/ferritin.svg`、`cbass.svg`
  - 原创几何图形，已按新配色（青绿/陶土/浅纸色）重绘；重新生成：`python scripts/generate_figures.py`
  - 展示于项目详情页；项目列表不显示图片。
- **favicon**：`public/favicon.svg`，由 `scripts/generate_figures.py` 生成。

## 部署与更新

### 主站：Netlify

- 访问地址：<https://kehaichen.netlify.app/>
- 源码仓库：<https://github.com/KeHaichen/personal-website>
- Netlify 项目：<https://app.netlify.com/projects/kehaichen>
- 构建与发布：`netlify.toml` 指定 `pnpm build` 和 `dist`，并设置 `SITE_BASE="/"`、`SITE_ORIGIN="https://kehaichen.netlify.app"`；站点直接部署在域名根路径。
- 站点访问保护：新 Netlify 项目初建时带有团队级 SSO 登录保护（会返回 401，表现为“网站打不开”）；已通过 Netlify API 关闭 `sso_login` / `account_sso_login`，现在为公开访问。如果以后重新开启，可在 Netlify 项目设置 → Access & security 中关闭。
- 当前通过 Netlify CLI 直接上传 `dist/` 发布；以后若把仓库连接到 Netlify 的 Git 集成，可改为推送即自动构建。

常用更新流程（一键构建并发布）：

```bash
pnpm deploy:netlify
```

> 脚本 `scripts/deploy-netlify.mjs` 会先执行 `pnpm build`，再调用 Netlify CLI 上传 `dist/`；需要已在本机登录 Netlify（`pnpm --package=netlify-cli@latest dlx netlify login`）。

### 备用镜像：GitHub Pages

- 仓库：<https://github.com/KeHaichen/personal-website>
- 目标地址：<https://kehaichen.github.io/personal-website/>（当前尚未生效）
- 仓库与工作流已就绪：`.github/workflows/deploy.yml` 在推送到 `main` 时构建并部署 GitHub Pages；工作流内通过 `SITE_BASE=/personal-website`、`SITE_ORIGIN=https://kehaichen.github.io` 生成项目子路径版本。
- 目前 GitHub 对新建账号的 Actions runner 长时间不分配：仓库的 “Deploy to GitHub Pages” 与 “pages-build-deployment” 均停在 queued（改用 `ubuntu-24.04` 也一样），与站点代码无关。待 GitHub 解除限制后，在仓库 Actions 页重新运行工作流即可上线镜像；不需要改代码。
- Pages 设置：仓库 Settings → Pages → Source 选择 **GitHub Actions**。

### 配置与本地预览

- `site.config.mjs` 控制线上域名、仓库名与子路径；默认 `SITE_ORIGIN=https://kehaichen.netlify.app`、`SITE_BASE=/`。GitHub Pages 工作流单独覆盖为项目子路径。
- `astro.config.mjs` 读取上述配置；所有站内链接、图片、favicon、CV PDF、主视觉与肖像都通过 `withBase()` 生成，`import.meta.env.BASE_URL` 决定最终前缀。
- 本地开发 / 预览：

```bash
pnpm dev      # http://localhost:4321/
pnpm preview  # 先 pnpm build，再访问 http://localhost:4321/
```

- 旧版纸感设计保存在提交 `8daf63b`；本次极简科学主页改版在后续提交中，可随时对比或回退。
- 以后如需绑定自定义域名，推荐在 Netlify 的 Domain management 中添加域名，并把 `site.config.mjs` 的 `SITE_ORIGIN` 改为新域名后重新构建发布；并为国内访问评估托管线路。

## 原始素材与隐私

- `个人简历原稿.docx`、`个人照片.jpg` 保留在工作区，已通过 `.gitignore` 排除，不会进入公开仓库。
- 网站使用处理后的肖像（仅 CV）、原创 3D 主视觉、两张 SVG 图版、CV PDF 和 Markdown 源文件。
- 公开内容：QQ 邮箱、教育/科研经历、2027 年直博与未来导师姓名；**不包含导师主页链接**、手机号或其他未提供的信息。
- 项目页只写简历中已有的角色、方法与训练经历，不虚构论文、实验数据或结果。后续有新成果时，按上面的笔记/项目流程添加。

## 质量检查

先构建并启动本地服务（例如 `pnpm preview`，默认地址为 `http://127.0.0.1:4321/`；本项目的截图 / QA 脚本默认也访问这个地址）。

```bash
# 行为检查：页面、内部链接、图片、肖像位置、PDF、筛选、复制邮箱、
# 语言切换、深色模式与深色主视觉、移动端溢出
pnpm qa

# 桌面 / 移动端、浅色 / 深色截图，输出到 .preview/（该目录不入库）
pnpm previews

# 也可以直接检查线上站点
PREVIEW_URL=https://kehaichen.netlify.app pnpm qa
```

可用 `PREVIEW_URL` 指定其他本地或线上地址；Chrome 不在默认路径时设置 `CHROME_PATH`。

- 当前构建会生成 15 个静态路由（中英文首页、研究、2 个项目、笔记列表、开篇笔记、CV，加 404）。
- 当前 `pnpm qa` 的 **33 项检查全部通过**；`PREVIEW_URL=https://kehaichen.netlify.app pnpm qa` 在线上同样 **33/33 通过**；中英文 CV PDF 均为 1 页。
- `prefers-color-scheme: dark` 会切换到深色主题与深色主视觉；桌面（1440px）与移动端（390px）截图均无横向溢出；个人肖像只在 `/cv/` 与 `/en/cv/` 出现。
- 当前主站部署在 Netlify 根路径，站内路径、图片、主视觉、CV PDF、favicon 均为根路径；GitHub Pages 镜像使用 `/personal-website/` 前缀。
- 字体：Newsreader、Inter、Noto Serif SC、Noto Sans SC、IBM Plex Mono，均通过 `@fontsource` 自托管。
- 中文/英文页面共用同一套内容模型；笔记英文版缺失时按上述回退规则处理。

## 版权与致谢

- 文字与个人资料：可海辰
- 首页 3D 核小体主视觉：基于 RCSB PDB **1KX5** 结构，用 [3Dmol.js](https://3dmol.org/) 自行渲染；PDB 结构数据来自 RCSB Protein Data Bank。
- 项目图版与 favicon：本仓库 `scripts/generate_figures.py` 生成的原创 SVG。
- 字体：Newsreader、Inter、Noto Serif SC、Noto Sans SC、IBM Plex Mono（SIL Open Font License）。
- 构建工具：Astro。
- 版式与气质参考：[menghaowei.github.io/mhw](https://menghaowei.github.io/mhw/)；仅参考其极简科学主页的版式与配色思路，未使用其图片或文字。旧版编辑设计参考实验记录本、学术期刊图版与纸本编辑设计。

---

Last updated: 2026.12
