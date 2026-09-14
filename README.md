# Kelun Wang — Personal Website

投资研究、策略与商业分析作品集，使用 Quarto 生成，通过 GitHub Pages 发布到 https://kelunwang.com。

## 更新原则

以 `da7ebf0` 的原设计为基准。内容更新应保留布局、地图、表单、美国电话、照片、技能图标、项目卡片和不冲突的文案；不要因简历或操作计划而自动简化 UI。只有用户明确要求重新设计时才改变这些设计。

## 文件与内容

- `index.qmd`：保留原首页问候、个人介绍、照片、San Diego / San Jose 信息，以及技能图标和悬停说明。
- `resume.qmd`：保留原摘要卡片、教育与经历时间线、项目卡片、技能图标及 PDF 下载入口；按已批准简历校正事实。
- `portfolio.qmd`：恢复原七张项目插图卡片、统计摘要、排序和文案，保留案例预测/观测结果的必要限定。
- `contact.qmd`：恢复原 San Jose 地图、联系表单、悬浮联系卡片，以及用户明确保留的美国电话 `(702) 349-3708`。公开邮箱为 `career@kelunwang.com`；表单沿用原有 FormSubmit 收件端点，避免更换现有投递配置。
- `projects/`、`posts/`：研究概述和分析案例。
- `files/Kelun_Wang_Resume.pdf`：网站使用的正式 Master Resume；`files/resume.pdf` 是内容相同的兼容副本，保留旧链接。
- `styles.css`：原有响应式设计、浅色/深色主题，以及此次内容更新所需的样式。
- `_quarto.yml`：正式构建的十三个页面、自定义域名元数据与静态资源配置。
- `docs/`：生成的发布文件；不要在这里直接修改页面内容。

原七个项目及文章全部恢复发布。HW2 使用用户已有 Card–Krueger 公开复现数据，已复制到 `posts/hw2/public.dat`，通过仓库相对路径读取。

CSI 页面只含公开履历和执行计划允许的高层介绍。脱敏演示文稿尚未提供，页面源码保留 TODO；确认可分享之后再添加，不公开私有代码或研究材料。地方政府债务研究中的约 8% 增长估计明确限定为研究政策情景下的模型结果。

## 本地构建与检查

本次使用 Quarto 1.9.36。课程文章构建依赖 R、knitr、rmarkdown，以及 dplyr、ggplot2、gt、knitr、scales、tidyr、purrr；所需数据已在仓库内。正式构建不依赖 Python/Jupyter 内核。

```bash
quarto render
python3 scripts/check_site.py
quarto preview --no-browser
```

`quarto check` 可用于检查机器环境。此次机器的通用检查发现旧 Jupyter 内核指向不存在的解释器；这不影响上述正式构建。只有运行依赖 Jupyter 的其他文档时才需修复该内核配置。

更新简历时，将最新批准的 PDF 同时复制到 `files/Kelun_Wang_Resume.pdf` 和 `files/resume.pdf`，重新构建。Google Drive 作为长期可编辑来源，网站始终提供仓库中的静态 PDF。根目录原始执行计划和来稿 PDF 作为本地交接文件保留，不发布。

## 发布与溯源

已通过 GitHub API 确认：Pages 使用 **`main` 分支的 `/docs`**，域名为 `kelunwang.com`。根目录及生成目录的 `CNAME` 和 `.nojekyll` 必须保留。

本次修正分支为 `restore-original-ui-factual-updates`，以 `da7ebf0`（`design-refresh-2026`）的原始 UI 为底稿。保留原布局、样式、组件和不冲突的文案，只修正必要事实。上一轮更新仍保留在 `refresh-research-portfolio-2026-09`，历史不重写。开发分支经检查后，以保留历史的 merge commit 合入 `main`，随后推送触发现有 Pages 部署。无需切换托管平台。

发布前检查源文件和生成文件的 diff，仅暂存本次修改；发布后确认 GitHub Pages 构建成功，并访问首页、简历、作品集、项目页及两个 PDF 地址。需要回退时，对合并提交使用 `git revert -m 1 <merge-commit>` 并正常推送，避免重写历史。
