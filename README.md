# Kelun Wang — Personal Website

投资研究、策略与商业分析作品集，使用 Quarto 生成，通过 GitHub Pages 发布到 https://kelunwang.com。

## 文件与内容

- `index.qmd`：个人简介、研究方法和精选作品入口。
- `resume.qmd`：学历与奖学金摘要、两页 PDF 预览、打开与下载入口。
- `portfolio.qmd`：明确列出的五个精选项目，顺序为 CSI、地方政府债务研究、Creative Gaming、Intuit、Tuango。
- `contact.qmd`：与 Master Resume 一致的上海地点、电话，以及 `career@kelunwang.com` 和 LinkedIn 联系方式。Email 链接打开访客的邮件客户端，无需第三方表单激活。
- `projects/`、`posts/`：研究概述和分析案例。
- `files/Kelun_Wang_Resume.pdf`：网站使用的正式 Master Resume；`files/resume.pdf` 是内容相同的兼容副本，保留旧链接。
- `styles.css`：原有响应式设计、浅色/深色主题，以及此次内容更新所需的样式。
- `_quarto.yml`：正式构建的九个页面、自定义域名元数据与静态资源配置。
- `docs/`：生成的发布文件；不要在这里直接修改页面内容。

课程作业 `posts/hw1` 至 `posts/hw4` 的源码、数据和原有资源仍在 Git 中，但不进入正式构建或作品集。HW2 缺少 `HW2/njmin/public.dat`，恢复发布前需自行准备有权使用的数据并检查运行环境；代码只保留仓库相对路径。

CSI 页面只含公开履历和执行计划允许的高层介绍。脱敏演示文稿尚未提供，页面源码保留 TODO；确认可分享之后再添加，不公开私有代码或研究材料。地方政府债务研究中的约 8% 增长估计明确限定为研究政策情景下的模型结果。

## 本地构建与检查

本次使用 Quarto 1.9.36。正式页面均为静态内容，不依赖 R/Python 执行或私有数据。

```bash
quarto render
python3 scripts/check_site.py
quarto preview --no-browser
```

`quarto check` 可用于检查机器环境。此次机器的通用检查发现旧 Jupyter 内核指向不存在的解释器；这不影响上述正式构建。若要重新执行课程代码，需先修复本机内核配置。

更新简历时，将最新批准的 PDF 同时复制到 `files/Kelun_Wang_Resume.pdf` 和 `files/resume.pdf`，重新构建。Google Drive 作为长期可编辑来源，网站始终提供仓库中的静态 PDF。根目录原始执行计划和来稿 PDF 作为本地交接文件保留，不发布。

## 发布与溯源

已通过 GitHub API 确认：Pages 使用 **`main` 分支的 `/docs`**，域名为 `kelunwang.com`。根目录及生成目录的 `CNAME` 和 `.nojekyll` 必须保留。

此次更新分支为 `refresh-research-portfolio-2026-09`，更新前基线为 `da7ebf0`（也保留在 `design-refresh-2026`）。开发分支经检查后，以保留历史的 merge commit 合入 `main`，随后推送触发现有 Pages 部署。无需切换托管平台。

发布前检查源文件和生成文件的 diff，仅暂存本次修改；发布后确认 GitHub Pages 构建成功，并访问首页、简历、作品集、项目页及两个 PDF 地址。需要回退时，对合并提交使用 `git revert -m 1 <merge-commit>` 并正常推送，避免重写历史。
