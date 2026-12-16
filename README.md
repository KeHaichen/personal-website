# 可海辰 · 研究笔记 / Haichen Ke · Research Notebook

一份公开的、会持续生长的研究笔记：问题、方法、阅读，以及尚未完成的思考。  
A public notebook of questions, methods, and unfinished thoughts.

- 中文站点：`/`
- English site：`/en/`
- 技术栈：Astro 7 + Markdown 内容集合，静态输出，无后端、无数据库、无统计追踪。
- 设计：纸感编辑风 + 实验记录本；深绿 / 朱砂 / 米白；自绘 SVG 图版与处理后的个人肖像。

## 快速开始

环境要求：Node.js 22.23+（当前项目在 Node 24 上构建），pnpm 7+（当前使用 pnpm 11）。

```bash
pnpm install
pnpm dev        # 本地预览，默认 http://localhost:4321
pnpm build      # 构建到 dist/
pnpm preview    # 预览构建结果
pnpm cv:pdf     # 重新生成中英文 CV PDF（先执行 pnpm build）
pnpm qa         # 行为检查（需先启动本地服务，如 pnpm preview）
pnpm previews   # 生成桌面/移动端截图到 .preview/（需本地服务）
```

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

## 如何添加一个研究项目

1. 复制 `templates/project.zh.md` → `src/content/projects/<slug>.zh.md`
2. 复制 `templates/project.en.md` → `src/content/projects/<slug>.en.md`（项目页目前要求中英两份）
3. 把图版放进 `public/images/figures/`，在 frontmatter 中填写 `figure`、`figureAlt`、`figureCaption`
4. 在 `order` 中设置排序（数字小的在前），然后提交。

项目 frontmatter 的必填字段见模板。`methods` 会显示在项目页侧栏和列表卡片上。

## 如何修改 CV

- 网页 CV 与 PDF 的数据源：`src/data/cv.ts`
- 荣誉、课程、技能、未来信息等都在这里；中英文各一份。
- 修改后重新生成 PDF：

```bash
pnpm build
pnpm cv:pdf
```

`pnpm cv:pdf` 使用本机 Chrome（默认 `C:\Program Files\Google\Chrome\Application\chrome.exe`）无头打印；如果 Chrome 在其他位置，设置 `CHROME_PATH` 环境变量。

生成的 PDF 在：

- `public/cv/Haichen-Ke-CV-zh.pdf`
- `public/cv/Haichen-Ke-CV-en.pdf`

CV 页的下载按钮会自动使用这两个文件。

## 如何修改首页 / 页面文案

- 首页：`src/components/pages/HomePage.astro`
- 研究页：`src/components/pages/ResearchPage.astro`
- 研究笔记：`src/components/pages/NotebookPage.astro`
- 简历页（CV）：`src/components/pages/CvPage.astro`
- 导航、邮箱、颜色常量：`src/data/site.ts`
- 全局视觉与响应式：`src/styles/global.css`

## 图片与图版

- 网页肖像：`public/images/portrait.webp`
  - 来源：`个人照片.jpg`（保留在本地，不提交到公开仓库）
  - 重新生成：`python scripts/process_portrait.py`（需要 Pillow + numpy）
- 三张自绘 SVG 图版：`public/images/figures/`
  - `heterochromatin.svg`
  - `ferritin.svg`
  - `cbass.svg`
  - 重新生成：`python scripts/generate_figures.py`
- 这些图版全部是原创几何图形，没有使用图库照片或第三方插画。

## Git 与后续上线

当前是本地 Git 仓库，`main` 分支。还没有关联 GitHub 远端。

等有 GitHub 账号后：

```bash
# 在 GitHub 新建空仓库后
git remote add origin <your-repo-url>
git push -u origin main
```

建议二选一：

1. **用户主页仓库**：仓库名 `<username>.github.io`，站点直接在根路径上线；在仓库设置中开启 GitHub Pages。
2. **Cloudflare Pages**：连接 GitHub 仓库，构建命令 `pnpm build`，输出目录 `dist`。

如果使用 `https://<username>.github.io/<repo>/` 这种项目子路径，还需要在 `astro.config.mjs` 中设置 `base` 并调整站内链接；本项目当前的站内链接按根路径 `/` 编写，因此优先使用用户主页仓库或绑定自定义域名。

上线前建议加一个自定义域名，并为国内访问评估托管线路。

## 原始素材与隐私

- `个人简历原稿.docx`、`个人照片.jpg` 保留在工作区，已通过 `.gitignore` 排除，不会进入公开仓库。
- 网站使用处理后的肖像、SVG 图版、CV PDF 和 Markdown 源文件。
- 公开内容：QQ 邮箱、教育/科研经历、2027 年直博与未来导师姓名；**不包含导师主页链接**、手机号或其他未提供的信息。
- 项目页只写简历中已有的角色、方法与训练经历，不虚构论文、实验数据或结果。后续有新成果时，按上面的笔记/项目流程添加。

## 质量检查

先构建并启动本地服务（例如 `pnpm preview`，默认端口 4321；本项目的截图 / QA 脚本默认访问 `http://127.0.0.1:4321`）。

```bash
# 行为检查：页面、内部链接、图片、PDF、筛选、复制邮箱、语言切换、移动端溢出
pnpm qa

# 桌面 / 移动端截图，输出到 .preview/（该目录不入库）
pnpm previews
```

可用 `PREVIEW_URL` 指定其他本地地址；Chrome 不在默认路径时设置 `CHROME_PATH`。

- 当前构建会生成 15 个静态路由（中英文首页、研究、2 个项目、笔记列表、开篇笔记、CV，加 404）。
- 当前 `pnpm qa` 的 31 项检查全部通过；英文笔记回退行为也单独验证过。
- 字体：Newsreader、Inter、Noto Serif SC、Noto Sans SC、IBM Plex Mono，均通过 `@fontsource` 自托管。
- 中文/英文页面共用同一套内容模型；笔记英文版缺失时按上述回退规则处理。

## 版权与致谢

- 文字与个人资料：可海辰
- 图版：本仓库 `scripts/generate_figures.py` 生成的原创 SVG
- 字体：Newsreader、Inter、Noto Serif SC、Noto Sans SC、IBM Plex Mono（SIL Open Font License）
- 构建工具：Astro
- 设计参考：实验记录本、学术期刊图版与纸本编辑设计

---

Last updated: 2026.12
